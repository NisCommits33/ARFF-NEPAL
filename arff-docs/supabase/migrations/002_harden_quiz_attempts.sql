-- Keep quiz analytics private until authenticated progress tracking is available.
drop policy if exists "Users can insert own quiz attempts" on public.quiz_attempts;

create policy "Authenticated users can insert own quiz attempts"
  on public.quiz_attempts for insert
  to authenticated
  with check (auth.uid() = user_id);

alter table public.quiz_attempts
  add constraint quiz_attempts_question_count_positive
    check (questions_attempted > 0),
  add constraint quiz_attempts_correct_answer_range
    check (correct_answers between 0 and questions_attempted),
  add constraint quiz_attempts_score_range
    check (score_percentage between 0 and 100);

alter table public.questions
  add constraint questions_options_are_four_items
    check (
      jsonb_typeof(options) = 'array'
      and jsonb_array_length(options) = 4
    );
