sap.ui.define(["sap/m/MessageToast"], function (MessageToast) {
  "use strict";

  return {
    daysUntilExpHandler: function (oContext, aSelectedContexts) {
      var ctx = oContext || (aSelectedContexts && aSelectedContexts[0]);
      if (!ctx) {
        MessageToast.show("No context found.");
        return;
      }

      var oData = ctx.getObject();
      console.log("Selected object:", oData);

      var sExpirationDate = oData.Expirationdate;
      console.log("Read Expirationdate:", sExpirationDate);

      if (!sExpirationDate) {
        MessageToast.show("No expiration date found.");
        return;
      }

      var expDate = new Date(sExpirationDate);
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      expDate.setHours(0, 0, 0, 0);

      var diffDays = Math.round((expDate - today) / (1000 * 60 * 60 * 24));
      var sMessage;

      if (diffDays > 0) {
        sMessage = "Expires in " + diffDays + " day" + (diffDays !== 1 ? "s" : "") + ".";
      } else if (diffDays === 0) {
        sMessage = "Expires today!";
      } else {
        sMessage =
          "Expired " +
          Math.abs(diffDays) +
          " day" +
          (Math.abs(diffDays) !== 1 ? "s" : "") +
          " ago.";
      }

      console.log(sMessage);
      MessageToast.show(sMessage);
    },
  };
});
