sap.ui.define([
	"sap/ui/demo/walkthrough/model/formatter",
	"sap/ui/model/resource/ResourceModel",
	"sap/ui/thirdparty/sinon",
	"sap/ui/thirdparty/sinon-qunit"
], function (formatter, ResourceModel) {
	"use strict";
	
	QUnit.module("Formatting functions", {
		setup: function () {
			this._oResourceModel = new ResourceModel({
				bundleUrl: sap.ui.require.toUrl("sap/ui/demo/walkthrough/i18n/i18n.properties")
			});
		},
		teardown: function () {
			this._oResourceModel.destroy();
		}
	});

	QUnit.test("Should return the translated texts", function (assert) {
		var oViewStub = {
			getModel: this.stub().withArgs("i18n").returns(this._oResourceModel)
		};
		var oControllerStub = {
			getView: this.stub().returns(oViewStub)
		};
		
		var fnIsolatedFormatter = formatter.statusText.bind(oControllerStub);
		
		assert.strictEqual(fnIsolatedFormatter("A"), "New", "The long text for status A is correct");
		assert.strictEqual(fnIsolatedFormatter("B"), "In Progress", "The long text for status B is correct");
		assert.strictEqual(fnIsolatedFormatter("C"), "Done", "The long text for status C is correct");
		assert.strictEqual(fnIsolatedFormatter("Foo"), "Foo", "The long text for status Foo is correct");
	});
});