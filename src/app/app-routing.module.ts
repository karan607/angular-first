import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AttributesWrapperComponent } from './attributes/pages/attributes-wrapper/attributes-wrapper.component';
import { BankAnalysisWrapperComponent } from './bank-analysis/pages/bank-analysis-wrapper/bank-analysis-wrapper.component';
import { CashflowWrapperComponent } from './cash-flow/pages/cashflow-wrapper/cashflow-wrapper.component';
import { CommonWrapComponent } from './common-wrapper/common-wrap/common-wrap.component';
import { CustomerAnalysisWrapperComponent } from './customer-analysis/pages/customer-analysis-wrapper/customer-analysis-wrapper.component';
import { DashboardWrapperComponent } from './dashboard/pages/dashboard-wrapper/dashboard-wrapper.component';
import { PreciseMatchWrapperComponent } from './precise-match/pages/precise-match-wrapper/precise-match-wrapper.component';
import { RawDataWrapperComponent } from './raw-data/pages/raw-data-wrapper/raw-data-wrapper.component';
import { StatementAnalysisWrapperComponent } from './statement-analysis/pages/statement-analysis-wrapper/statement-analysis-wrapper.component';
import { LoginComponent } from './user-auth/pages/login/login.component';

const routes: Routes = [
  { path: '', component: LoginComponent }, 
  { path: 'common-wrapper', component: CommonWrapComponent,
  children: [    
    { path: 'dashboard', component: DashboardWrapperComponent },
    { path: 'attributes', component: AttributesWrapperComponent },
    { path: 'cash-flow', component: CashflowWrapperComponent },
    { path: 'statement-analysis', component: StatementAnalysisWrapperComponent },
    { path: 'customer-analysis', component: CustomerAnalysisWrapperComponent },
    { path: 'raw-data', component: RawDataWrapperComponent },
    { path: 'bank-analysis', component: BankAnalysisWrapperComponent },
    { path: 'precise-match', component: PreciseMatchWrapperComponent }   
  ]
},  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
