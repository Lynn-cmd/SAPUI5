sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/demo/walkthrough/model/formatter",
    "sap/m/MessageToast"
], function (Controller, JSONModel, formatter, MessageToast) {
    "use strict";

    return Controller.extend("sap.ui.demo.walkthrough.controller.Detail", {

        formatter: formatter,
        // 页面初始化
        onInit: function () {
            // 页面上需要的辅助模型（货币单位等）
            this.getView().setModel(new JSONModel({
                currency: "EUR"
            }), "view");
            // 页面绑定模型
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("detail").attachMatched(this._onRouteMatched, this);
        },
        // 路由匹配时，把当前视图绑定到被点击的那一行数据
        _onRouteMatched: function (oEvent) {
            var oArgs = oEvent.getParameter("arguments");
            var sInvoiceId = oArgs && oArgs.invoiceId;

            if (sInvoiceId === undefined || sInvoiceId === null || sInvoiceId === "") {
                return;
            }

            // 把当前视图绑定到被点击的那一行数据
            var sPath = "/Invoices/" + sInvoiceId;
            this.getView().bindElement({
                path: sPath,
                model: "invoice"
            });

            // 评分控件在详情页里只有一个实例，切换到其他 invoice 时需要恢复对应状态
            var oContext = this.getView().getBindingContext("invoice");
            var oInvoice = oContext && oContext.getObject();
            var oRatingControl = this.byId("productRating");
            if (oInvoice && oRatingControl) {
                oRatingControl.setState(oInvoice.Rating || 0, !!oInvoice.Rated);
            }
        },
        // 返回到主页面
        onPageNavButtonPress: function () {
            sap.ui.core.UIComponent.getRouterFor(this).navTo("overview");
        },
        // 评分
        onRatingChange : function (oEvent) {
            var fValue = oEvent.getParameter("value");
            var oContext = this.getView().getBindingContext("invoice");
            var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

            // 把评分保存到当前 invoice 上，切换其他 item 时互不影响
            if (oContext) {
                var sPath = oContext.getPath();
                var oModel = this.getView().getModel("invoice");
                oModel.setProperty(sPath + "/Rating", fValue);
                oModel.setProperty(sPath + "/Rated", true);
            }

            MessageToast.show(oResourceBundle.getText("ratingConfirmation", [fValue]));
        }

    });
});
