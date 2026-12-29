-- Run this read-only check before and after applying the migration.
-- Before: inspect old_variants and compare the custom group fingerprints.
-- After: compare those same group IDs, and verify target_is_neutral.
/*
WITH current_default AS (
  SELECT pg_get_expr(d.adbin, d.adrelid) AS expr
  FROM pg_catalog.pg_attrdef d
  JOIN pg_catalog.pg_attribute a ON a.attrelid = d.adrelid AND a.attnum = d.adnum
  WHERE d.adrelid = 'public.telegram_community_settings'::regclass
    AND a.attname = 'welcome_message'
), checks AS (
  SELECT group_id, welcome_message,
         welcome_message ILIKE '%NGÔI SAO SÁNG%' AS has_old_title,
         format('%L::text', welcome_message) COLLATE "C" = expr AS matches_default,
         welcome_message COLLATE "C" = E'🌟 Chào mừng {full_name} đến với <b>cộng đồng</b> 🙏\n\n✨ Angel AI luôn đồng hành ngay trên Telegram. Bé có thể:\n• Tag <b>@FUNRICH bot</b> trong group để hỏi\n• Hoặc nhắn riêng Angel bất kỳ lúc nào 💛\n\nMời bé đọc /rules trước khi gửi tin nhắn đầu tiên nhé.' AS neutral
  FROM public.telegram_community_settings CROSS JOIN current_default
)
SELECT (SELECT expr FROM current_default) AS default_expression,
       count(*) AS total,
       count(*) FILTER (WHERE has_old_title) AS old_title,
       count(*) FILTER (WHERE has_old_title AND matches_default) AS exact_old,
       count(*) FILTER (WHERE has_old_title AND NOT matches_default) AS old_variants,
       count(*) FILTER (WHERE neutral) AS neutral_count,
       bool_or(matches_default) FILTER (WHERE group_id = -1003730971165) AS target_matches_default,
       bool_or(neutral) FILTER (WHERE group_id = -1003730971165) AS target_is_neutral,
       jsonb_object_agg(group_id::text, md5(welcome_message))
         FILTER (WHERE NOT matches_default AND group_id IS NOT NULL) AS nondefault_fingerprints
FROM checks;
*/

DO $migration$
DECLARE
  old_default_expr text;
  changed_rows bigint;
BEGIN
  -- Keep the original default and the rows stable until both changes commit.
  LOCK TABLE public.telegram_community_settings IN ACCESS EXCLUSIVE MODE;

  SELECT pg_get_expr(d.adbin, d.adrelid) INTO STRICT old_default_expr
  FROM pg_catalog.pg_attrdef d
  JOIN pg_catalog.pg_attribute a ON a.attrelid = d.adrelid AND a.attnum = d.adnum
  WHERE d.adrelid = 'public.telegram_community_settings'::regclass
    AND a.attname = 'welcome_message';

  IF strpos(old_default_expr, 'NGÔI SAO SÁNG') = 0
     OR strpos(old_default_expr, 'VÒNG TRÒN ĐỆ NHỊ THÂN') = 0
     OR old_default_expr !~ $literal$^'([^']|'')*'::text$$literal$ THEN
    RAISE EXCEPTION 'Unexpected welcome_message default. Review the original text before applying.';
  END IF;

  ALTER TABLE public.telegram_community_settings
    ALTER COLUMN welcome_message SET DEFAULT E'🌟 Chào mừng {full_name} đến với <b>cộng đồng</b> 🙏\n\n✨ Angel AI luôn đồng hành ngay trên Telegram. Bé có thể:\n• Tag <b>@FUNRICH bot</b> trong group để hỏi\n• Hoặc nhắn riêng Angel bất kỳ lúc nào 💛\n\nMời bé đọc /rules trước khi gửi tin nhắn đầu tiên nhé.';

  -- Compare the entire quoted text literal, including whitespace and HTML.
  -- Never execute the catalog expression or match rows by title alone.
  UPDATE public.telegram_community_settings
  SET welcome_message = DEFAULT
  WHERE format('%L::text', welcome_message) COLLATE "C" = old_default_expr;

  GET DIAGNOSTICS changed_rows = ROW_COUNT;
  RAISE NOTICE 'Updated % exact matches of the previous welcome_message default.', changed_rows;
END;
$migration$;
