import { Component, ChangeDetectionStrategy } from '@angular/core';
import { SKILLS } from '../types/interfaces';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {
  readonly groups = SKILLS;
}
