/* 고수템 미니 웹앱 공통 링크·통화 헬퍼 */
(function () {
  var H = "https://";
  var LC = H + "link.coupang.com/a/";
  window.CURATOR_DECKS = window.CURATOR_DECKS || {};
  window.CURATOR_HELPERS = {
    H: H,
    LC: LC,
    DN: function (q) { return H + "search.danawa.com/dsearch.php?query=" + encodeURIComponent(q); },
    EN: function (q) { return H + "www.enuri.com/search.jsp?keyword=" + encodeURIComponent(q); },
    QZ: function (q) { return H + "quasarzone.com/bbs/qb_saleinfo?keyword=" + encodeURIComponent(q); },
    BJ: function (q) { return H + "m.bunjang.co.kr/search/products?q=" + encodeURIComponent(q); },
    won: function (n) { return n === 0 ? "0원" : typeof n === "number" ? n.toLocaleString("ko-KR") + "원" : n; }
  };
})();
