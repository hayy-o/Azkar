import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `<nav class="navbar navbar-dark bg-dark mb-4">
  <div class="container-fluid">
    <span class="navbar-brand mb-0 h1">🌙 Azkar App</span>
  </div>
</nav>
`,
  styles: [`header { background: #eee; padding: 10px; }`]
})
export class HeaderComponent {}
