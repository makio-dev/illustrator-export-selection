/**
 * ExportSelectionToNewDoc_FitArtboard.jsx
 * 目的: 現在選択中のオブジェクトだけを新規AIにペーストし、
 *       その選択範囲にアートボードをフィットさせる（保存はしない）
 * 備考: Illustrator CC以降
 */

(function () {
  if (app.documents.length === 0) {
    alert("ドキュメントが開いていません。");
    return;
  }

  var srcDoc = app.activeDocument;
  var sel = srcDoc.selection;

  if (!sel || sel.length === 0) {
    alert("オブジェクトが選択されていません。書き出したいオブジェクトを選択してから実行してください。");
    return;
  }

  // 余白（pt）
  var MARGIN_PT = 0;

  // コピー
  try {
    app.copy();
  } catch (e) {
    alert("コピーに失敗しました: " + e);
    return;
  }

  // 適当なサイズで新規ドキュメント作成（色空間は継承）
  var initialW = 500, initialH = 500;
  var newDoc = app.documents.add(srcDoc.documentColorSpace, initialW, initialH);

  // ペースト
  try {
    app.paste();
  } catch (e) {
    alert("ペーストに失敗しました: " + e);
    return;
  }

  // ペースト直後の選択状態を確認
  if (!newDoc.selection || newDoc.selection.length === 0) {
    alert("貼り付け後に選択が確認できません。");
    return;
  }

  // 描画を更新
  app.redraw();

  // シンプルな境界取得とアートボード設定
  try {
    var sel = newDoc.selection;
    
    // 最初のオブジェクトの境界を基準に開始
    var firstBounds = sel[0].visibleBounds;
    var left = firstBounds[0];
    var top = firstBounds[1];
    var right = firstBounds[2];
    var bottom = firstBounds[3];
    
    // 全てのオブジェクトの境界を統合
    for (var i = 1; i < sel.length; i++) {
      var bounds = sel[i].visibleBounds;
      left = Math.min(left, bounds[0]);
      top = Math.max(top, bounds[1]);
      right = Math.max(right, bounds[2]);
      bottom = Math.min(bottom, bounds[3]);
    }
    
    // 余白を追加
    left -= MARGIN_PT;
    top += MARGIN_PT;
    right += MARGIN_PT;
    bottom -= MARGIN_PT;
    
    // アートボードを設定
    newDoc.artboards[0].artboardRect = [left, top, right, bottom];
    
  } catch (e) {
    alert("境界の取得に失敗しました: " + e);
    return;
  }

  // 最終的な描画更新
  app.redraw();
})();