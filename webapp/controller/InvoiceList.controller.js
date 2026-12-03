sap.ui.define([
	 
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/demo/walkthrough/model/formatter" ,
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
    
], function(
    // 上面引用的顺序，和下面传参的顺序 这两个顺序要一致
	Controller,
	JSONModel,
	formatter,
	Filter,
	FilterOperator 
) {
	"use strict";

	return Controller.extend("sap.ui.demo.walkthrough.controller.InvoiceList", {

        formatter: formatter, 

        /**
         * @override
         * @returns {void|undefined}
         */

        // 初始化函数
        onInit: function() {

            var oViewModel = new JSONModel({
                currency:"EUR"
            });
            this.getView().setModel(oViewModel,"view")
        },
        // 点击搜索按钮，进行过滤
        onFilterInvoices: function(oEvent) {

            //Build filter array
            var aFilter = [];
            var sQuery = oEvent.getParameter("query");
            if (sQuery) {
                aFilter.push(new Filter("ProductName", FilterOperator.Contains, sQuery));
            }
            // apply filter to binding
            var oList = this.byId("invoiceList");
            var oBinding = oList.getBinding("items");
            oBinding.filter(aFilter); // 传入filter数组，进行过滤
        },

        // 点击行，跳转到详情页
        onSelectInvoice: function(oEvent) {
            var oItem = oEvent.getSource();
            var oBindingContext = oItem.getBindingContext("invoice");
            if (!oBindingContext) {
                return;
            }

            // 当前行的 binding path，例如 "/Invoices/4"
            var sPath = oBindingContext.getPath();
            var sInvoiceId = sPath.substring(sPath.lastIndexOf("/") + 1);

            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("detail", {
                invoiceId: sInvoiceId
            });
        }
        
	});
});