sap.ui.define([
	"sap/ui/core/util/MockServer",
    "sap/base/util/UriParameters"
], function (MockServer,
	UriParameters) {
	"use strict";
	return {
		init: function () {
			// create
			var oMockServer = new MockServer({
				rootUri: "/destinations/northwind/V2/Northwind/Northwind.svc/"
			}); 
			var oUriParameters = UriParameters.fromURL(window.location.href);
			// configure mock server with a delay of 1s
			MockServer.config({
				autoRespond: true,
				autoRespondAfter: oUriParameters.get("serverDelay") || 1000
			});
			// simulate
			var sPath = sap.ui.require.toUrl("sap.ui.demo.walkthrough/localService");
			oMockServer.simulate(sPath + "/metadata.xml", sPath + "/mockdata");
			// start
			oMockServer.start();
		}
	};
});
