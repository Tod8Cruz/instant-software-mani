-- Seed existing 8 products into products table

INSERT INTO products (id, name, name_en, name_ja, image, width, height, default_color, type, slot_config, slots, sort_order) VALUES
(
  'mini_long_4',
  '4컷긴거',
  'Mini 4-Cut (Long)',
  'ロング4カット',
  'https://photoicon.pages.dev/1.png',
  236, 555, '#000000', 'repeat',
  '{"count":4,"width":181,"height":119,"direction":"col","manualGap":10,"isCentered":true}',
  NULL, 1
),
(
  'mini_long_3',
  '3컷긴거',
  'Mini 3-Cut (Long)',
  'ロング3カット',
  'https://photoicon.pages.dev/2.png',
  236, 555, '#000000', 'repeat',
  '{"count":3,"width":181,"height":160,"direction":"col","manualGap":11,"isCentered":true}',
  NULL, 2
),
(
  'mini_long_2',
  '2컷긴거',
  'Mini 2-Cut (Long)',
  'ロング2カット',
  'https://photoicon.pages.dev/3.png',
  236, 555, '#000000', 'repeat',
  '{"count":2,"width":181,"height":244,"direction":"col","manualGap":11,"isCentered":true}',
  NULL, 3
),
(
  'mini_rect_4',
  '4컷 미니 직사각',
  'Mini 4-Cut',
  'ミニ長方形4カット',
  'https://photoicon.pages.dev/4.png',
  201, 319, '#000000', 'custom',
  NULL,
  '[{"x":19.5,"y":23.5,"w":78,"h":133},{"x":103.5,"y":23.5,"w":78,"h":133},{"x":19.5,"y":162.5,"w":78,"h":133},{"x":103.5,"y":162.5,"w":78,"h":133}]',
  4
),
(
  'mini_rect_3',
  '3컷 미니 직사각',
  'Mini 3-Cut',
  'ミニ長方形3カット',
  'https://photoicon.pages.dev/5.png',
  201, 319, '#000000', 'repeat',
  '{"count":3,"width":152,"height":87,"direction":"col","manualGap":5,"isCentered":true}',
  NULL, 5
),
(
  'mini_rect_2',
  '2컷 미니 직사각',
  'Mini 2-Cut',
  'ミニ長方形2カット',
  'https://photoicon.pages.dev/6.png',
  201, 319, '#000000', 'repeat',
  '{"count":2,"width":152,"height":127,"direction":"col","manualGap":13,"isCentered":true}',
  NULL, 6
),
(
  'mini_id_1',
  '1컷 증명사진',
  'ID Photo 1-Cut',
  '証明写真1カット',
  'https://photoicon.pages.dev/7.png',
  201, 319, '#000000', 'repeat',
  '{"count":1,"width":152,"height":270,"direction":"col","manualGap":0,"isCentered":true}',
  NULL, 7
),
(
  'mini_polaroid_1',
  '1컷 폴라로이드',
  'Polaroid 1-Cut',
  'ポラロイド1カット',
  'https://photoicon.pages.dev/8.png',
  201, 319, '#000000', 'repeat',
  '{"count":1,"width":152,"height":235,"direction":"col","manualGap":0,"isCentered":false,"marginTop":25}',
  NULL, 8
)
ON CONFLICT (id) DO NOTHING;
