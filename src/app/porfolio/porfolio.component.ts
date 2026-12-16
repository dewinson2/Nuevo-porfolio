import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { HeaderComponent } from '../header/header.component';
import { ExperienceComponent } from '../experience/experience.component';
import { ProyectsComponent } from '../proyects/proyects.component';
import { AboutMeComponent } from '../about-me/about-me.component';
import { FooterComponent } from '../footer/footer.component';
import { SkillsComponent } from '../skills/skills.component';

@Component({
  selector: 'app-porfolio',
  imports: [NavComponent, HeaderComponent, ExperienceComponent, ProyectsComponent, SkillsComponent, AboutMeComponent, FooterComponent],
  templateUrl: './porfolio.component.html',
  styleUrl: './porfolio.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PorfolioComponent {

}
