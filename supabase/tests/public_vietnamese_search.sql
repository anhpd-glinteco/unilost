begin;
do $$
begin
  if public.fold_vietnamese_search('Ví ĐỎ ở thư viện') <> 'Vi DO o thu vien' then
    raise exception 'Vietnamese uppercase and accents not folded';
  end if;
  if public.fold_vietnamese_search(U&'Vi\0301 \0110o\0309') <> 'Vi Do' then
    raise exception 'Decomposed Vietnamese does not match NFC';
  end if;
  if public.fold_vietnamese_search('Tủ 100%_A') <> 'Tu 100%_A' then
    raise exception 'Search folding changed punctuation';
  end if;
  if (select count(*) from information_schema.columns
      where table_schema = 'public' and table_name = 'posts'
        and column_name in ('search_title', 'search_location', 'search_description')
        and is_generated = 'ALWAYS') <> 3 then
    raise exception 'Generated search columns not installed';
  end if;
end;
$$;
rollback;
