import { Component } from '@angular/core';
import { JobApply } from '../../components/job-apply/job-apply';
import { Header } from '../../components/header/header';
@Component({
  selector: 'app-jobs',
  imports: [JobApply, Header],
  templateUrl: './jobs.html',
  styleUrl: './jobs.scss',
})
export class Jobs {
  isJobApplienceOpen = true;
  closeJobApplience()
  {
    this.isJobApplienceOpen = false;
  }
}
