// Home exercises shown by a speaking coach (Priya or Kenji): media/coach/ex/<id>.mp4 (640 px, with English speech) + <id>.jpg.
// The clip starts without sound (phones only allow sound after a tap); the captions are in the app's language.
// Each clip runs once in full (hello, explanation, "keep going"), then repeats only its last part, the silent repetitions.
// The player is in clipplayer.js.
const TIL_REPS = 'Keep going until you reach your reps.', TIL_TIME = 'Keep going until your time is up.', HOLD = 'Keep holding until your time is up.';
const LEGS = 'Do all your reps, then switch legs.', UP = 'Then push back up.', UP_OUT = 'Then push back up, and breathe out.', STRAIGHT = 'Keep your body straight from head to heels.';

// id: [start of the "keep going" part, start of the silent repetitions, that part's text, captions as [second, text]]
const C = (talk, loop, go, cues) => ({ loop, cues: [[0, 'Let\'s do it together!'], ...cues, [talk, go], [talk + 2.7, 'Haven\'t started yet? Jump in now!'], [loop, go]] });
export const CLIPS = {
  // Kenji
  'archer-pushup': C(16.3, 22.1, TIL_REPS, [[3.2, 'Start in a push-up, with your hands very wide.'], [7.9, 'Lower towards one hand, and keep the other arm straight.'], [12.1, UP], [13.5, 'Switch sides every rep.']]),
  'decline-pushup': C(16.3, 22.1, TIL_REPS, [[3.2, 'Hands on the floor, feet up on a sturdy chair.'], [6.9, 'Lower your chest towards the floor.'], [9.5, UP], [12.3, STRAIGHT]]),
  'diamond-pushup': C(16.3, 22.1, TIL_REPS, [[3.2, 'Hands together under your chest, thumbs and fingers touching.'], [6.9, 'Lower your chest, elbows close to your body.'], [10.2, UP], [12.3, 'Too hard? Do them from your knees.']]),
  'hollow-hold': C(15.1, 20, HOLD, [[3.2, 'Lie on your back, then lift your arms, shoulders and legs.'], [7.9, 'Press your lower back into the floor.'], [10, 'Hold still, and keep breathing.'], [12.9, 'Too hard? Bend your knees.']]),
  'incline-pushup': C(16.4, 22.2, TIL_REPS, [[3.2, 'Hands on the edge of a sturdy table, feet back.'], [6.9, 'Lower your chest to the edge.'], [9.5, UP_OUT], [12.7, STRAIGHT]]),
  'knee-pushup': C(16.4, 22.2, TIL_REPS, [[3.2, 'Knees down, hands a bit wider than your shoulders.'], [7.2, 'Lower your chest, almost to the floor.'], [9.9, UP_OUT], [12.7, 'Keep a straight line from your knees to your head.']]),
  'lying-leg-raise': C(16.3, 22.1, TIL_REPS, [[3.2, 'Lie on your back, hands under your hips.'], [6.9, 'Lift both legs until they point straight up.'], [9.8, 'Then lower them slowly.'], [12.3, 'Keep your lower back on the floor.']]),
  'mountain-climber': C(15.9, 21.7, TIL_TIME, [[3.2, 'Start in a push-up position, arms straight.'], [6.4, 'Drive one knee towards your chest.'], [8.6, 'Then switch legs, at a steady pace.'], [12, 'Keep your hips low, and your back flat.']]),
  'pike-pushup': C(16.3, 22.1, TIL_REPS, [[3.2, 'Hands and feet on the floor, hips up high.'], [6.9, 'Bend your elbows, and lower your head towards the floor.'], [10.5, UP], [12.3, 'Keep your hips high the whole time.']]),
  'wall-pushup': C(16.4, 22.2, TIL_REPS, [[3.2, 'Hands on the wall at chest height, arms straight.'], [7.1, 'Bend your elbows, chest towards the wall.'], [9.9, 'Then push back, and breathe out.'], [12.7, 'Keep your body in one straight line.']]),
  'wall-sit': C(15.1, 20, HOLD, [[3.2, 'Lean your back against a wall and slide down.'], [6.7, 'Stop when your knees are bent at 90 degrees.'], [9.8, 'Keep your back flat on the wall.'], [12, 'Hold still, and breathe slowly.']]),
  // Priya
  'bw-bulgarian': C(16.3, 22.1, TIL_REPS, [[3.2, 'Rest one foot behind you on a sturdy chair.'], [6.9, 'Lower your back knee towards the floor.'], [9.6, 'Push through your front foot to stand up.'], [12.5, LEGS]]),
  'bw-calf-raise': C(16.3, 22.1, TIL_REPS, [[3.2, 'Stand on the edge of a step, heels hanging off, hands on a wall.'], [7.3, 'Rise up onto your toes as high as you can.'], [10, 'Then lower your heels slowly.'], [12.5, 'Keep your knees straight.']]),
  'chair-squat': C(16.4, 22.2, TIL_REPS, [[3.2, 'Stand in front of a sturdy chair, feet hip-width apart.'], [7.2, 'Sit back, until you lightly touch the seat.'], [9.8, 'Then push through your whole foot, and stand up.'], [12.8, 'Use your hands only if you need to.']]),
  'jump-squat': C(14.2, 19.9, TIL_REPS, [[3.2, 'Squat down, with your chest up.'], [5.6, 'Jump up as high as you can.'], [7.9, 'Land softly, on bent knees.'], [10.5, 'Then go straight into the next one.']]),
  'jumping-jacks': C(15.4, 21.2, TIL_TIME, [[3.2, 'Stand tall, with your arms by your sides.'], [5.9, 'Jump your feet apart, and swing your arms overhead.'], [9.2, 'Then jump back together.'], [10.7, 'Keep a steady pace.']]),
  'bw-reverse-lunge': C(18.5, 24.5, TIL_REPS, [[3.2, 'Stand tall, and take a big step backwards.'], [6.8, 'Lower your back knee towards the floor.'], [8.6, 'Then push through your front foot, and stand up.'], [11.8, LEGS]]),
  'sl-calf-raise': C(16.3, 22.1, TIL_REPS, [[3.2, 'Stand on one foot on the edge of a step, hands on a wall.'], [7.2, 'Rise up onto your toes as high as you can.'], [9.8, 'Then lower your heel slowly.'], [12.3, LEGS]]),
  'sl-glute-bridge': C(16.3, 22.1, TIL_REPS, [[3.2, 'Lie on your back, one foot flat, the other leg straight.'], [6.9, 'Push through your heel and lift your hips.'], [9.7, 'Lower slowly, with control.'], [12.4, LEGS]]),
  'bw-sl-rdl': C(16.3, 22.1, TIL_REPS, [[3.2, 'Stand on one leg, with a soft knee.'], [6.8, 'Lean forward from your hips, and reach the other leg back.'], [10.6, 'Keep your back straight, then stand tall.'], [13.2, LEGS]]),
  'couch-hip-thrust': C(16.3, 22.1, TIL_REPS, [[3.2, 'Rest your upper back on the edge of a sofa, feet flat.'], [7.1, 'Push through your heels and lift your hips.'], [9.6, 'Then lower slowly.'], [12.3, 'Squeeze your glutes at the top of every rep.']]),
  'air-squat': C(16.4, 22.2, TIL_REPS, [[3.2, 'Feet shoulder-width apart, toes slightly out.'], [7.1, 'Sit your hips back and down, chest up.'], [9.8, 'Then push through your feet and stand tall.'], [12.7, 'Go only as low as feels good.']]),
  superman: C(16.3, 22.1, TIL_REPS, [[3.2, 'Lie face down, arms stretched out in front.'], [6.8, 'Lift your arms, chest and legs a little.'], [9.8, 'Hold for two seconds, then lower slowly.'], [12.7, 'Keep your eyes on the floor.']]),
  'prone-ytw': C(17.4, 23.2, TIL_REPS, [[3.2, 'Lie on the floor, with your face lifted.'], [7.3, 'Lift your arms into a Y, thumbs up. Then a T, and then a W.'], [13.7, 'Move slowly, each letter is one rep.']]),
};

export const hasCoachClip = (id) => Object.hasOwn(CLIPS, id);
export const coachClipFile = (id) => `media/coach/ex/${id}`;
