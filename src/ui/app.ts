import { html } from 'hono/html';

export const PlayerApp = () => html`
  <!-- AlpineJS Component Scope -->
  <div x-data="gameLogic()">
    
    <nav>
      <ul><li><strong>🐕 YAPPER</strong> <small>Rambler</small></li></ul>
      <ul><li>Score: <span x-text="score"></span></li></ul>
    </nav>

    <div x-show="loading" aria-busy="true">Fetching Slop...</div>

    <div x-show="!loading && questions.length === 0">
      <article>No content found. Feed the Yapper!</article>
    </div>

    <!-- QUESTIONS LOOP -->
    <template x-for="(item, index) in questions" :key="item.id">
      <article class="mb-4">
        
        <header>
          <small x-text="item.type.toUpperCase()"></small>
        </header>

        <!-- TYPE: FLASHCARD -->
        <template x-if="item.type === 'flashcard'">
          <div x-data="{ flipped: false }" @click="flipped = !flipped" class="flashcard">
            <h2 x-show="!flipped" x-text="item.content.front"></h2>
            <h2 x-show="flipped" style="color: #43a047" x-text="item.content.back"></h2>
            <small x-show="!flipped" style="opacity:0.5; margin-top:20px;">(Tap to reveal)</small>
          </div>
        </template>

        <!-- TYPE: QUIZ -->
        <template x-if="item.type === 'quiz'">
          <div x-data="{ answered: false, correct: false }">
            <h3 x-text="item.content.question"></h3>
            <div class="grid">
              <template x-for="(opt, idx) in item.content.options">
                <button 
                  class="outline"
                  :class="{ 'correct': answered && idx === item.content.correctIndex, 'wrong': answered && idx !== item.content.correctIndex && $el.classList.contains('clicked') }"
                  :disabled="answered"
                  @click="
                    $el.classList.add('clicked');
                    answered = true; 
                    if(idx === item.content.correctIndex) { correct = true; score++; }
                  "
                  x-text="opt">
                </button>
              </template>
            </div>
            <footer x-show="answered">
              <strong x-show="correct" style="color:#43a047">✅ Correct!</strong>
              <strong x-show="!correct" style="color:#e53935">❌ Wrong answer.</strong>
            </footer>
          </div>
        </template>

      </article>
    </template>
  </div>

  <script>
    function gameLogic() {
      return {
        loading: true,
        questions: [],
        score: 0,
        async init() {
          const res = await fetch('/api/questions');
          this.questions = await res.json();
          this.loading = false;
        }
      }
    }
  </script>
`;
