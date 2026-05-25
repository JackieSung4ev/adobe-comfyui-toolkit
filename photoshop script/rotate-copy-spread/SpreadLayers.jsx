// Photoshop 扑克牌扇形分布脚本 - 完美对齐版
if (app.documents.length > 0) {
  app.activeDocument.suspendHistory("Poker Fan Spread Final", "main()");
}

function main() {
  var doc = app.activeDocument;
  var selectedLayers = getSelectedLayersList();

  // 过滤掉非图层对象（防止选到组名导致索引出错）
  var finalLayers = [];
  for (var k = 0; k < selectedLayers.length; k++) {
    if (selectedLayers[k].typename === "ArtLayer") {
      finalLayers.push(selectedLayers[k]);
    }
  }

  if (finalLayers.length < 1) {
    alert("请确保选中的是图层，而不是图层组文件夹！");
    return;
  }

  // --- 用户配置参数 ---
  var targetX = 1050; // 扇子底部的中心 X
  var targetY = 1400; // 扇子底部的中心 Y

  var startAngle = 0; // 第一张牌的角度 (稍微调大一点让第一张更斜)
  var stepAngle = 5; // 每一张牌增加的角度
  var spreadGap = 60; // 每一张横向拉开的固定距离
  var useAnchor = "BOTTOMCENTER"; // 必须用底边中心作为旋转支点
  // ------------------

  for (var i = 0; i < finalLayers.length; i++) {
    var layer = finalLayers[i];

    // 1. 基础重置：先精准重叠在 (targetX, targetY)
    var curBounds = layer.bounds;
    var curX = (parseFloat(curBounds[0]) + parseFloat(curBounds[2])) / 2;
    var curBottomY = parseFloat(curBounds[3]);

    layer.translate(targetX - curX, targetY - curBottomY);

    // 2. 线性平摊逻辑：
    // 第一张(i=0) 会在最左边，最后一张会在最右边
    var offset = (i - (finalLayers.length - 1) / 2) * spreadGap;
    layer.translate(offset, 0);

    // 3. 执行旋转
    var currentAngle = startAngle + i * stepAngle;
    layer.rotate(currentAngle, AnchorPosition[useAnchor]);
  }
}

// 稳定获取图层并排除文件夹干扰
function getSelectedLayersList() {
  var layers = [];
  try {
    var targetLayersID = stringIDToTypeID("targetLayers");
    var desc = new ActionReference();
    desc.putEnumerated(charIDToTypeID("Dcmn"), charIDToTypeID("Ordn"), charIDToTypeID("Trgt"));
    var resultDesc = executeActionGet(desc);

    if (resultDesc.hasKey(targetLayersID)) {
      var list = resultDesc.getList(targetLayersID);
      for (var i = 0; i < list.count; i++) {
        var ref = new ActionReference();
        ref.putIndex(charIDToTypeID("Lyr "), list.getReference(i).getIndex() + 1);
        var lyr = app.activeDocument.layers.getByName(executeActionGet(ref).getString(charIDToTypeID("Nm  ")));
        layers.push(lyr);
      }
    }
  } catch (e) {
    if (app.activeDocument.activeLayer) layers.push(app.activeDocument.activeLayer);
  }
  // 关键：保持你截图中的倒序，这样最上面的图层在最左侧/最表面
  return layers.reverse();
}
