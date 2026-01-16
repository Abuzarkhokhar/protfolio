let urduJokes = [
  "استاد: اتنے نمبر کیسے آئے؟ طالب علم: دعا اور نقل 😄",
  "بیوی: مجھ میں کیا کمی ہے؟ شوہر: خاموشی 😅",
  "امی: موبائل چھوڑ دو! میں: امی بس یہ جوک 😜",
  "دوست: پڑھائی کیسی جا رہی ہے؟ میں: نیند اچھی ہے 😂",
  "ڈاکٹر: ورزش کرو۔ مریض: موبائل بھی تو ہلتا ہے 😆",
  "استاد: نقل کیوں؟ طالب علم: سر، گروپ ورک 🤣"
];

function newJoke(){
  let random = Math.floor(Math.random() * urduJokes.length);
  document.getElementById("joke").innerText = urduJokes[random];
}
