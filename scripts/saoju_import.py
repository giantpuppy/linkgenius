"""从扫剧原文件或单剧 API 生成可用 psql 执行的事务 SQL。"""
import argparse
import csv
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

TABLES = {
    'performances': ('source_year,row_number,starts_at,city,musical,theatre,actors_text,roles_text', 2),
    'musicals': ('row_number,title,originality,progress,premiere_text,notes,companies,credits', 1),
    'api_performances': ('city,musical,theatre,starts_at,cast_members,source_url,fetched_at', 4),
}
HEADER = ['时间','城市','音乐剧','卡司','剧院']


def records(path, header):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream)
        if next(reader) != header:
            raise ValueError(f'{path} 表头不符')
        for row in reader:
            if len(row) != len(header):
                raise ValueError(f'{path} 第 {reader.line_num} 行字段不符')
            yield row


def history(directory, year):
    actors = records(directory / f'{year}_1.csv', HEADER)
    roles = records(directory / f'{year}_2.csv', HEADER)
    for n, (left,right) in enumerate(zip(actors,roles,strict=True),1):
        if left[:3]+left[4:] != right[:3]+right[4:]:
            raise ValueError(f'{year} 第 {n} 条记录不一致')
        time,city,title,cast,theatre = left
        yield [year,n,time,city,title,theatre,cast,right[3]]


def live(title, begin, end, city):
    params = urlencode(dict(musical=title,begin_date=begin,end_date=end))
    url = 'https://y.saoju.net/yyj/api/search_musical_show/?' + params
    with urlopen(url,timeout=30) as response:
        shows = json.load(response)['show_list']
    fetched = datetime.now(timezone.utc).isoformat()
    for row in shows:
        if city and row['city'] != city:
            continue
        yield [row['city'],title,row['theatre'],row['time'],row['cast'],url,fetched]


def statement(table, rows):
    columns, key_size = TABLES[table]
    names = columns.split(',')
    types = {'source_year':'int','row_number':'int','starts_at':'timestamp',
             'cast_members':'jsonb','fetched_at':'timestamptz'}
    payload = [dict(zip(names,row,strict=True)) for row in rows]
    data = json.dumps(payload,ensure_ascii=False,separators=(',',':')).replace("'","''")
    fields = ','.join(n+' '+types.get(n,'text') for n in names)
    update = ','.join(n+'=excluded.'+n for n in names[key_size:])
    return (f'insert into saoju.{table} ({columns}) select * from '
            f"jsonb_to_recordset('{data}'::jsonb) as src({fields}) "
            f"on conflict ({','.join(names[:key_size])}) do update set {update};")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    subs = parser.add_subparsers(dest='kind',required=True)
    archive = subs.add_parser('history')
    archive.add_argument('directory',type=Path)
    archive.add_argument('year',type=int)
    meta = subs.add_parser('musicals')
    meta.add_argument('csv',type=Path)
    api = subs.add_parser('api')
    for arg in ('musical','begin','end','city'):
        api.add_argument(arg)
    args = parser.parse_args()
    if args.kind == 'history':
        table,rows = 'performances',list(history(args.directory,args.year))
    elif args.kind == 'musicals':
        header = ['音乐剧','原创性','进度','首演日期','其他信息','制作公司','主创信息']
        table,rows = 'musicals',[[i,*r] for i,r in enumerate(records(args.csv,header),1)]
    else:
        table,rows = 'api_performances',list(live(args.musical,args.begin,args.end,args.city))
    print('begin;\nset local standard_conforming_strings=on;')
    for i in range(0,len(rows),200):
        print(statement(table,rows[i:i+200]))
    print('commit;')
    print(f'{table}: {len(rows)}',file=sys.stderr)


if __name__ == '__main__':
    main()
