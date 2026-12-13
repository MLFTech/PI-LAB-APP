/* Guide data: Example 1 (aerodynamic drag of a towed banner, from Guide 1). Rendered by js/templates/guide.js. */
(function () {
  const sup = (s) => `<sup>${s}</sup>`;
  const [A, B, G] = [sup('α'), sup('β'), sup('γ')];
  const figure = '<img src="img/guides/banner-drag.png" width="1090" height="233" alt="An airplane tows a rectangular banner of height h and length l; the drag on the banner points backwards.">';
  PiLab.registerGuide({
    id: 'banner-drag', tabLabel: 'Example 1 · Banner drag', crumb: 'Example 1',
    subtitle: 'Follow one worked example from a list of variables to three dimensionless numbers.',
    problem: {
      text: 'The AIAA Design Build &amp; Fly (DBF) team must find the factors that influence the <b>aerodynamic drag D</b> on a rectangular banner towed behind their airplane. The banner size is set by its <b>length l</b> and <b>height h</b>. Assume the drag also depends on the airplane’s <b>airspeed</b>, the <b>air density</b> and the <b>viscosity</b>, and that the banner stays flat and does not flutter in the flow.',
      equation: 'D = f ( ρ∞, V∞, μ∞, h, l )',
      goal: '<b>Goal:</b> use the Buckingham Π method to find the dimensionless groups that govern the drag.', figure,
      wideFigure: true,          // banner-shaped picture: shown full width above the statement
    },
    steps: [
      { title: 'Identify the variables', blocks: [
        { type: 'p', html: 'List the quantity you want, the drag D, and every quantity it depends on. Together they make <b>n = 6</b> variables. In implicit form the problem is <i>g</i> ( ρ∞, V∞, μ∞, h, l, D ) = 0.' },
        { type: 'table', head: ['Symbol', 'Quantity', 'Unit (SI)', 'Role'], rows: [
          ['D', 'Drag on the banner', 'N &nbsp;(kg·m·s⁻²)', '<b>Dependent</b> · what we want to predict'],
          ['ρ∞', 'Air density', 'kg·m⁻³', '<b>Independent</b> · fluid property'],
          ['V∞', 'Airspeed', 'm·s⁻¹', '<b>Independent</b> · flow condition'],
          ['μ∞', 'Air viscosity', 'Pa·s &nbsp;(kg·m⁻¹·s⁻¹)', '<b>Independent</b> · fluid property'],
          ['h', 'Banner height', 'm', '<b>Independent</b> · geometry'],
          ['l', 'Banner length', 'm', '<b>Independent</b> · geometry']] }] },
      { title: 'Write each variable in fundamental dimensions', blocks: [
        { type: 'p', html: 'Use mass (M), length (L) and time (T). Three different dimensions appear, so <b>k = 3</b>.' },
        { type: 'cells', cols: 3, items: [{ html: '[D] = M L T⁻²' }, { html: '[ρ∞] = M L⁻³' }, { html: '[V∞] = L T⁻¹' }, { html: '[μ∞] = M L⁻¹ T⁻¹' }, { html: '[h] = L' }, { html: '[l] = L' }] }] },
      { title: 'Count the dimensionless groups', blocks: [
        { type: 'p', html: 'The theorem says the number of groups is the number of variables minus the number of dimensions.' },
        { type: 'equation', html: 'N − K = 6 − 3 = 3 groups&nbsp; (Π₁, Π₂, Π₃)', size: 'clamp(20px,3.2vw,38px)' }] },
      { title: 'Choose the repeating variables', blocks: [
        { type: 'p', html: 'The <b>number of repeating variables must be the same as the number of fundamental dimensions</b>. Step 2 found k = 3 (M, L and T), so pick exactly three variables that together contain M, L and T. Each remaining variable is then paired with them to form one group.' },
        { type: 'equation', html: 'repeating variables = fundamental dimensions = k = 3', size: 'clamp(17px,2.4vw,28px)' },
        { type: 'p', html: 'Use these guidelines to choose well:' },
        { type: 'repeating',
          dependent: ['It is the quantity whose value <b>depends on the others</b>: the result you are trying to predict. In this problem it is the drag D. Fly faster, or tow a bigger banner, and D changes.',
            'The other five are <b>independent variables</b>: they are set by the flight and the banner. D cannot be a repeating variable because it would appear in Π₂ and Π₃ as well, and we could no longer isolate it in Π₁.'],
          kinds: { 'Geometric property': 'banner length l', 'Flow property': 'airspeed V∞', 'Fluid property': 'air density ρ∞' },
          check: { title: 'Check our choice: ρ∞, V∞, l', items: ['✓ Three repeating variables for k = 3 dimensions (rule 1)', '✓ One of each kind: l is geometric, V∞ is a flow property, ρ∞ is a fluid property (rule 2)', '✓ D is left out (rule 3)', '✓ Together they cover M, L and T (rule 5)', '✓ None is dimensionless, none share dimensions (rules 6–7)', '✗ h is not chosen: same dimensions as l (rule 7)', '✗ μ∞ is not chosen: less basic, it would sit in every Π (rules 9–10)'] },
          pis: ['Π₁ = g₁ ( ρ∞, V∞, l, D )', 'Π₂ = g₂ ( ρ∞, V∞, l, μ∞ )', 'Π₃ = g₃ ( ρ∞, V∞, l, h )'] },
        { type: 'note', html: 'tip: other choices work too, but some give more familiar numbers' }] },
      { title: 'Solve for the exponents', blocks: [
        { type: 'p', html: 'Give each repeating variable an unknown power α, β, γ, then require every dimension to cancel so that the group is dimensionally homogeneous. Work through all three groups the same way:' },
        { type: 'exponents',
          howto: [
            'Write the Π group: the repeating variables raised to unknown powers α, β, γ, times one remaining variable.',
            'Replace every variable with its fundamental dimensions from Step 2, keeping the unknown powers. A Π group is dimensionless, so the whole product equals M⁰ L⁰ T⁰.',
            'Collect the powers of M, L and T. Each total must be zero, which gives one equation per dimension.',
            'Read off the powers that make every equation true, then put them back into the group to get the original Π group.'],
          groups: [
            { title: `Π₁ = (ρ∞)${A} (V∞)${B} (l)${G} D`, dims: `(M L⁻³)${A} (L T⁻¹)${B} (L)${G} (M L T⁻²) = M⁰ L⁰ T⁰`,
              lines: ['M: 0 = α + 1', 'L: 0 = −3α + β + γ + 1', 'T: 0 = −β − 2'],
              solution: 'α = −1, &nbsp;β = −2, &nbsp;γ = −2', result: 'Π₁ = ρ∞⁻¹ V∞⁻² l⁻² D = D / (ρ∞ V∞² l²)' },
            { title: `Π₂ = (ρ∞)${A} (V∞)${B} (l)${G} μ∞`, dims: `(M L⁻³)${A} (L T⁻¹)${B} (L)${G} (M L⁻¹ T⁻¹) = M⁰ L⁰ T⁰`,
              lines: ['M: 0 = α + 1', 'L: 0 = −3α + β + γ − 1', 'T: 0 = −β − 1'],
              solution: 'α = −1, &nbsp;β = −1, &nbsp;γ = −1', result: 'Π₂ = ρ∞⁻¹ V∞⁻¹ l⁻¹ μ∞ = μ∞ / (ρ∞ V∞ l)' },
            { title: `Π₃ = (ρ∞)${A} (V∞)${B} (l)${G} h`, dims: `(M L⁻³)${A} (L T⁻¹)${B} (L)${G} (L) = M⁰ L⁰ T⁰`,
              lines: ['M: 0 = α', 'L: 0 = −3α + β + γ + 1', 'T: 0 = −β'],
              solution: 'α = 0, &nbsp;β = 0, &nbsp;γ = −1', result: 'Π₃ = ρ∞⁰ V∞⁰ l⁻¹ h = h / l' }] }] },
      { title: 'Read the results and tidy them up', blocks: [
        { type: 'p', html: 'Substitute the exponents from Step 5 to get the <b>actual result</b> of each group. Because a dimensionless group stays dimensionless when inverted, multiplied by a constant or multiplied by another group, we can then <b>change</b> it into the familiar named form.' },
        { type: 'results', rows: [
          { p: 'Π₁', rawSub: '= ρ∞⁻¹ V∞⁻² l⁻² D', raw: '= D / (ρ∞ V∞² l²)', change: 'multiply by ½,<br>use the banner area A', finalSub: 'q∞ = ½ ρ∞ V∞² is the dynamic pressure, A = h l', final: '= D / (½ ρ∞ V∞² A)', name: 'Drag coefficient', sym: 'C<sub>D</sub>' },
          { p: 'Π₂', rawSub: '= ρ∞⁻¹ V∞⁻¹ l⁻¹ μ∞', raw: '= μ∞ / (ρ∞ V∞ l)', change: 'take the<br>inverse', final: '= ρ∞ V∞ l / μ∞', name: 'Reynolds number', sym: 'Re' },
          { p: 'Π₃', rawSub: '= ρ∞⁰ V∞⁰ l⁻¹ h', raw: '= h / l', change: 'take the<br>inverse', final: '= l / h', name: 'Aspect ratio', sym: 'AR' }],
          final: 'φ ( C<sub>D</sub>, Re, AR ) = 0 &nbsp;or&nbsp; C<sub>D</sub> = f ( Re, AR )', note: 'the drag on the banner now depends on just two dimensionless numbers instead of five variables' }] },
    ],
    footer: [{ label: '← Introduction', href: '#/' }, { label: 'Try the exercises →', href: '#/exercise', primary: true }],
    source: 'Worked example: aerodynamic drag of a towed banner (Guide 1, AIAA Design Build &amp; Fly) · Variable-selection guidelines adapted from lecture slide 7-16',
  });
})();
