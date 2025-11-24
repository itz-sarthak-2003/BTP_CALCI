sap.ui.define([
    "sap/ui/core/mvc/Controller",
      	"sap/m/MessageBox",
       "sap/ui/model/json/JSONModel",


  
], (Controller,MessageBox,JSONModel) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {
            var oModel=new JSONModel();
            this.getView().setModel(oModel,"stud");

            var r1={
                "no1" : "5",
                "no2" : "0"
            }

            var oSetModel = this.getView().getModel("stud");
            oSetModel.setData(r1);

        },
        onAdd: function(){
            var no1 = Number(this.getView().byId("Num1").getValue());
            var no2 = Number(this.getView().byId("Num2").getValue());
            var res = no1+no2;
            this.getView().byId("Result").setValue(res);

            var oModelData = this.getView().getModel("stud").getData();
             MessageBox.success("no1 is: "+ oModelData.no1 +" and no2 is: "+oModelData.no2 +" result is: "+oModelData.no3);
        },

                onSub: function(){
            var no1 = Number(this.getView().byId("Num1").getValue());
            var no2 = Number(this.getView().byId("Num2").getValue());
            var res = no1-no2;
            this.getView().byId("Result").setValue(res);

            var oModelData = this.getView().getModel("stud").getData();
             MessageBox.success("no1 is: "+ oModelData.no1 +" and no2 is: "+oModelData.no2 +" result is: "+oModelData.no3);
        },

                onDiv: function(){
            var no1 = Number(this.getView().byId("Num1").getValue());
            var no2 = Number(this.getView().byId("Num2").getValue());
            if(no2==0){
                MessageBox.error("Number 2 not be 0 for divide operation");
            }
            var res = no1/no2;
            this.getView().byId("Result").setValue(res);

            var oModelData = this.getView().getModel("stud").getData();
             MessageBox.success("no1 is: "+ oModelData.no1 +" and no2 is: "+oModelData.no2 +" result is: "+oModelData.no3);
        },

                onMul: function(){
            var no1 = Number(this.getView().byId("Num1").getValue());
            var no2 = Number(this.getView().byId("Num2").getValue());
            var res = no1*no2;
            this.getView().byId("Result").setValue(res);

            var oModelData = this.getView().getModel("stud").getData();
             MessageBox.success("no1 is: "+ oModelData.no1 +" and no2 is: "+oModelData.no2 +" result is: "+oModelData.no3);
        },

        
    });
});