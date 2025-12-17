## Application Details
|               |
| ------------- |
|**Generation Date and Time**<br>Fri Dec 05 2025 05:10:49 GMT+0000 (Coordinated Universal Time)|
|**App Generator**<br>SAP Fiori Application Generator|
|**App Generator Version**<br>1.19.6|
|**Generation Platform**<br>SAP Business Application Studio|
|**Template Used**<br>List Report Page V2|
|**Service Type**<br>OData URL|
|**Service URL**<br>https://services.odata.org/V2/(S(ywzlxk0to3s33pvsmznmv4og))/OData/OData.svc/|
|**Module Name**<br>zproductsupplierlistreporttemplate|
|**Application Title**<br>Manage Product Suppliers|
|**Namespace**<br>com.dp|
|**UI5 Theme**<br>sap_horizon|
|**UI5 Version**<br>1.143.0|
|**Enable Code Assist Libraries**<br>False|
|**Enable TypeScript**<br>False|
|**Add Eslint configuration**<br>False|
|**Main Entity**<br>Products|
|**Navigation Entity**<br>Supplier|

## zproductsupplierlistreporttemplate

An SAP Fiori application.

### Starting the generated app

-   This app has been generated using the SAP Fiori tools - App Generator, as part of the SAP Fiori tools suite.  To launch the generated application, run the following from the generated application root folder:

```
    npm start
```

- It is also possible to run the application using mock data that reflects the OData Service URL supplied during application generation.  In order to run the application with Mock Data, run the following from the generated app root folder:

```
    npm run start-mock
```

#### Pre-requisites:

1. Active NodeJS LTS (Long Term Support) version and associated supported NPM version.  (See https://nodejs.org)

## Application Output

### Initial View List Report of Products
![LRProducts](docs/LR-InitialView-Products-Annotations.png)

### List Report Custom Filter for ID
![LRIDCustomFilter](docs/LR-ID-CustomFilter-Annotation.png)

### On ItemPress in Object Page display Supplier, Products and Categories details
![OPAllDetails](docs/OP-Supplier-CategoryDetails-Annotations.png)

### Object Page Edit Automatic
![OPEdit](docs/OP-Edit-Supplier-Category-Automatically-Annotation.png)

### Object Page Delete Automatic but Error
![OPDelete](docs/OP-Delete-Error-Annotation.png)
