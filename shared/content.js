/* Shared content store for all memorial pages (Christmas archive, 2027 New Year, and future chapters).
 * Single source of truth for LETTERS, PROMISES, BLESSINGS, PAGES, and Supabase Echo endpoint.
 * Note: Recipient names are decoded at runtime from UTF-8 Base64 so no plain-text Chinese names live in source.
 */
(function (global) {
  function b64u(str) {
    try {
      var bin = atob(str), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder('utf-8').decode(bytes);
    } catch (_) {
      return '';
    }
  }

  var N_FULL = b64u('6YOR55+l5oGp');
  var N_NICK = b64u('6YOR5oGp5aau');

  function resolveName(n) {
    if (n) return n;
    try {
      if (typeof global.zznRecipientName === 'string' && global.zznRecipientName) return global.zznRecipientName;
    } catch (_) {}
    return N_FULL || '你';
  }

  const LETTERS = [
    {
      id: '2027-01-01',
      year: '2027',
      en: 'Happy New Year',
      date: '2027.01.01',
      shortDate: '1 月 1 日',
      preview: '新的一年，希望你依旧开心',
      paragraphs: function (n) {
        return [
          ['新年快乐，' + resolveName(n) + '。'],
          [
            '新的一年，希望你依旧开心，依旧快乐。',
            '希望你的生活里永远有期待，希望你拥有自己想要的生活，希望你找到属于自己的价值，也希望你心里那些大大小小的愿望，都能一一实现。'
          ],
          ['这样的话，我应该也会很开心吧。']
        ];
      },
      closing: '2026，再见咯。',
      confess: function () { return '2027，' + (N_NICK || resolveName()) + '，很高兴认识你。'; },
      hasFireworkBtn: true
    },
    {
      id: '2026-12-28',
      year: '2026',
      en: 'December 28',
      date: '2026.12.28',
      shortDate: '12 月 28 日',
      preview: '今天深圳也有点冷',
      paragraphs: [
        ['今天深圳也有点冷，天气说不上好坏。看到消息，总想先确认一下头像是不是粉色背景。消息框打开又关上，抖音的分享按下去又点取消。唯一心照不宣的，好像只剩往歌单里放一些歌——或是歌词，或是歌名，藏着想让对方看到的内容。'],
        [
          '能多做点什么吗？好像不能。',
          '我是很喜欢别人吗？',
          '好像我也只是很爱我自己。',
          '所以要逃跑吗？会讨厌 zzn 吗？',
          '好像会 好像不会。'
        ]
      ],
      closing: '只是今天，我好像不是粉红色的泡泡。'
    },
    {
      id: '2026-xmas',
      year: '2026',
      en: 'Merry Christmas',
      date: '2026.12.25',
      shortDate: '12 月 25 日',
      preview: '圣诞快乐，安全降落',
      lines: ['圣诞快乐，', '安全降落，一切顺利。', '下次就靠得再近一点吧。'],
      confess: function (n) { return '我喜欢' + resolveName(n) + '。'; },
      promiseIds: ['grad-2027']
    }
  ];

  const PROMISES = [
    {
      id: 'grad-2027',
      tag: '小约定',
      title: '陪你毕业',
      sub: '错过了一次毕业，这次想亲眼看看',
      status: 'open',
      doneDate: ''
    }
  ];

  const BLESSINGS = [
    '岁岁平安', '顺遂无忧', '万事胜意',
    '喜乐常伴', '日日好梦', '烟火可亲',
    '前路坦荡', '得偿所愿', '满载星光',
    '星河长明', '长乐未央', '所愿皆成'
  ];

  const PAGES = [
    { id: 'christmas', label: '✦ 回看 2026 圣诞树存档版', href: '../christmas/' }
  ];

  global.ZZN_SHARED = {
    LETTERS: LETTERS,
    PROMISES: PROMISES,
    BLESSINGS: BLESSINGS,
    PAGES: PAGES,
    SB_URL: 'https://dnkaqlcnvtfynnqdcfoa.supabase.co/rest/v1/star_notes',
    SB_KEY: 'sb_publishable_ago4IOiSs42wGjQvRpsEoA_0ut-NUdP'
  };
})(window);
