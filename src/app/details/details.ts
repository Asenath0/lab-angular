import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [
    RouterLink,
  ],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  id: string | null = null;
  person?: Person;
  constructor(
    private route: ActivatedRoute,
    private personLsService: PersonLs
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
      this.person = this.id 
        ? this.personLsService.getPerson(parseInt(this.id)) 
        : undefined;
    });
  }
}
