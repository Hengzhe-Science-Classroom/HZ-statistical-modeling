window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Cox Proportional Hazards Model',
    subtitle: 'The Workhorse of Survival Regression',
    sections: [
        // ===== SECTION 1: The Proportional Hazards Assumption =====
        {
            id: 'ch15-sec01',
            title: 'The Proportional Hazards Assumption',
            content: `
                <h2>The Proportional Hazards Assumption</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>
                            The Cox proportional hazards model, introduced by Sir David Cox in 1972, is the most widely used
                            regression model in survival analysis. Its appeal lies in a remarkable structural insight: one can
                            estimate the effect of covariates on the hazard without specifying the baseline hazard function.
                            This chapter develops the model from its foundational proportional hazards assumption through
                            partial likelihood estimation, tie-breaking methods, diagnostic procedures, extensions to
                            time-varying covariates, and stratification techniques.
                        </p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Core Idea</div>
                    <div class="env-body">
                        <p>
                            Suppose two patients differ by a single covariate (say, one received a drug and the other did not).
                            The proportional hazards assumption says that the ratio of their hazard functions is
                            <em>constant over time</em>. If the treated patient has half the hazard of the untreated patient
                            at time \\(t = 1\\), then the treated patient also has half the hazard at \\(t = 10\\), at
                            \\(t = 100\\), and at every other time point.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.1 (Cox Proportional Hazards Model)</div>
                    <div class="env-body">
                        <p>
                            Let \\(T\\) be a non-negative survival time and \\(\\mathbf{x} = (x_1, \\dots, x_p)^\\top\\)
                            a vector of covariates. The <strong>Cox proportional hazards model</strong> specifies the
                            hazard function as
                        </p>
                        \\[
                            h(t \\mid \\mathbf{x}) = h_0(t) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})
                            = h_0(t) \\exp\\!\\bigl(\\beta_1 x_1 + \\cdots + \\beta_p x_p\\bigr),
                        \\]
                        <p>
                            where \\(h_0(t)\\) is an arbitrary, unspecified <strong>baseline hazard function</strong>
                            (the hazard for a subject with \\(\\mathbf{x} = \\mathbf{0}\\)), and
                            \\(\\boldsymbol{\\beta} = (\\beta_1, \\dots, \\beta_p)^\\top\\) is the vector of regression
                            coefficients to be estimated.
                        </p>
                    </div>
                </div>

                <p>
                    Several features of this formulation deserve comment. First, the model is
                    <strong>semiparametric</strong>: it makes a parametric assumption about the covariate effects
                    (multiplicative, via the exponential link) but leaves the baseline hazard \\(h_0(t)\\) completely
                    unspecified. This flexibility is the model's greatest strength. Second, the exponential form
                    guarantees that \\(h(t \\mid \\mathbf{x}) > 0\\) for all \\(t\\), as required for a hazard function.
                </p>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 15.1 (Hazard Ratio)</div>
                    <div class="env-body">
                        <p>
                            For two subjects with covariate vectors \\(\\mathbf{x}\\) and \\(\\mathbf{x}^*\\), the
                            <strong>hazard ratio</strong> is
                        </p>
                        \\[
                            \\frac{h(t \\mid \\mathbf{x})}{h(t \\mid \\mathbf{x}^*)}
                            = \\frac{h_0(t) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})}
                                   {h_0(t) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}^*)}
                            = \\exp\\!\\bigl(\\boldsymbol{\\beta}^\\top (\\mathbf{x} - \\mathbf{x}^*)\\bigr).
                        \\]
                        <p>
                            This ratio does <em>not</em> depend on \\(t\\), hence the name "proportional hazards."
                            In particular, for a one-unit increase in \\(x_j\\) (with all other covariates held fixed),
                            the hazard is multiplied by \\(\\exp(\\beta_j)\\).
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.1 (Clinical Trial)</div>
                    <div class="env-body">
                        <p>
                            Consider a clinical trial comparing a new drug (\\(x = 1\\)) versus placebo (\\(x = 0\\)).
                            Under the Cox model, \\(h(t \\mid x) = h_0(t) e^{\\beta x}\\). If
                            \\(\\hat{\\beta} = -0.5\\), then the hazard ratio is
                            \\(\\text{HR} = e^{-0.5} \\approx 0.607\\). This means the drug reduces the hazard of
                            death by approximately 39.3% at <em>every</em> time point, relative to placebo.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 15.1 (Relationship to Survival and Cumulative Hazard)</div>
                    <div class="env-body">
                        <p>
                            Under the Cox model, the cumulative hazard and survival functions are
                        </p>
                        \\[
                            H(t \\mid \\mathbf{x}) = H_0(t) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}), \\qquad
                            S(t \\mid \\mathbf{x}) = \\bigl[S_0(t)\\bigr]^{\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})},
                        \\]
                        <p>
                            where \\(H_0(t) = \\int_0^t h_0(u)\\,du\\) and \\(S_0(t) = \\exp(-H_0(t))\\) are the
                            baseline cumulative hazard and survival functions. Thus the survival curves for different
                            covariate values never cross under proportional hazards.
                        </p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">When PH Fails</div>
                    <div class="env-body">
                        <p>
                            Proportional hazards is a strong assumption. It fails when the covariate effect changes
                            over time. Classic violations include: (1) a treatment with an initial benefit that wears
                            off (delayed treatment effect), (2) a risk factor whose effect reverses after some time
                            point, or (3) crossing survival curves. We will study diagnostics for these situations
                            in Section 4 and remedies in Sections 5 and 6.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch15-ph-assumption',
                    title: 'Proportional Hazards: Constant Hazard Ratio Over Time',
                    description: 'Visualize the PH assumption: two hazard functions whose ratio remains constant. Adjust the hazard ratio and observe that the curves scale multiplicatively.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 40, originX: 70, originY: 350
                        });

                        var hr = 0.5;
                        var baseShape = 1.5;

                        function baselineHazard(t) {
                            // Weibull-like baseline: h0(t) = shape * t^(shape-1)
                            if (t <= 0) return 0;
                            return baseShape * Math.pow(t, baseShape - 1) * 0.3;
                        }

                        function draw() {
                            viz.clear();

                            var ctx = viz.ctx;
                            // Draw custom axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(70, 350);
                            ctx.lineTo(550, 350);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(70, 350);
                            ctx.lineTo(70, 20);
                            ctx.stroke();

                            // Axis labels
                            viz.screenText('Time (t)', 310, 385, viz.colors.text, 13, 'center');
                            ctx.save();
                            ctx.translate(18, 185);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Hazard h(t)', 0, 0);
                            ctx.restore();

                            // Time axis ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 10; t += 2) {
                                var sx = 70 + t * 48;
                                ctx.fillText(t, sx, 354);
                                ctx.beginPath();
                                ctx.moveTo(sx, 350);
                                ctx.lineTo(sx, 353);
                                ctx.stroke();
                            }

                            // Hazard axis ticks
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var h = 0; h <= 3; h += 0.5) {
                                var sy = 350 - h * 100;
                                if (sy < 20) break;
                                ctx.fillText(h.toFixed(1), 64, sy);
                                if (h > 0) {
                                    ctx.strokeStyle = viz.colors.grid;
                                    ctx.lineWidth = 0.5;
                                    ctx.beginPath();
                                    ctx.moveTo(70, sy);
                                    ctx.lineTo(550, sy);
                                    ctx.stroke();
                                    ctx.strokeStyle = viz.colors.axis;
                                    ctx.lineWidth = 1.5;
                                }
                            }

                            // Draw baseline hazard h0(t)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var t = 0.05 + i * 10 / 200;
                                var hVal = baselineHazard(t);
                                var px = 70 + t * 48;
                                var py = 350 - hVal * 100;
                                if (py < 20) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw h(t|x=1) = h0(t) * HR
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 200; i++) {
                                var t = 0.05 + i * 10 / 200;
                                var hVal = baselineHazard(t) * hr;
                                var px = 70 + t * 48;
                                var py = 350 - hVal * 100;
                                if (py < 20) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw hazard ratio arrow at t=5
                            var tMark = 5;
                            var h0Val = baselineHazard(tMark);
                            var h1Val = h0Val * hr;
                            var xMark = 70 + tMark * 48;
                            var y0 = 350 - h0Val * 100;
                            var y1 = 350 - h1Val * 100;
                            if (y0 > 20 && y1 > 20) {
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(xMark, y0);
                                ctx.lineTo(xMark, y1);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('HR = ' + hr.toFixed(2), xMark + 8, (y0 + y1) / 2, viz.colors.teal, 12, 'left');
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(380, 30, 14, 3);
                            viz.screenText('h\u2080(t)  (baseline, x=0)', 400, 32, viz.colors.blue, 12, 'left');
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(380, 50, 14, 3);
                            viz.screenText('h(t|x=1) = h\u2080(t) \u00D7 HR', 400, 52, viz.colors.orange, 12, 'left');

                            viz.screenText('Hazard Ratio = ' + hr.toFixed(2), 310, 15, viz.colors.white, 14, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Hazard Ratio (HR)', 0.1, 3.0, hr, 0.1, function(val) {
                            hr = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Baseline Shape', 0.5, 3.0, baseShape, 0.1, function(val) {
                            baseShape = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Under the Cox model \\(h(t \\mid \\mathbf{x}) = h_0(t)\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})\\), suppose \\(\\beta_1 = 0.7\\) for a binary covariate \\(x_1\\). (a) Compute the hazard ratio for \\(x_1 = 1\\) vs. \\(x_1 = 0\\). (b) Interpret this hazard ratio in words. (c) Does the hazard ratio depend on \\(t\\)?',
                    hint: 'The hazard ratio is \\(\\exp(\\beta_1)\\). Think about what "proportional" means.',
                    solution: '(a) The hazard ratio is \\(\\text{HR} = \\exp(0.7) \\approx 2.014\\). (b) Subjects with \\(x_1 = 1\\) experience roughly twice the instantaneous risk of the event compared to subjects with \\(x_1 = 0\\), at every time point. (c) No, the hazard ratio \\(\\exp(\\beta_1)\\) is a constant that does not depend on \\(t\\). This is precisely the proportional hazards assumption.'
                },
                {
                    question: 'Show that the Cox PH model implies \\(\\log\\bigl[-\\log S(t \\mid \\mathbf{x})\\bigr] = \\log H_0(t) + \\boldsymbol{\\beta}^\\top \\mathbf{x}\\). Explain why a plot of \\(\\log[-\\log \\hat{S}(t)]\\) against \\(\\log t\\) for different groups should yield parallel curves if PH holds.',
                    hint: 'Start from \\(S(t \\mid \\mathbf{x}) = \\exp(-H_0(t) e^{\\boldsymbol{\\beta}^\\top \\mathbf{x}})\\) and take logs twice.',
                    solution: 'We have \\(S(t \\mid \\mathbf{x}) = \\exp\\bigl(-H_0(t)\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})\\bigr)\\). Taking the negative log: \\(-\\log S(t \\mid \\mathbf{x}) = H_0(t)\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})\\). Taking log again: \\(\\log[-\\log S(t \\mid \\mathbf{x})] = \\log H_0(t) + \\boldsymbol{\\beta}^\\top \\mathbf{x}\\). For two groups (say, \\(x = 0\\) and \\(x = 1\\)), the difference \\(\\log[-\\log S(t \\mid x=1)] - \\log[-\\log S(t \\mid x=0)] = \\beta\\), which is constant in \\(t\\). Therefore, the log-log survival plots should be parallel curves separated by a vertical distance of \\(\\beta\\). When plotted against \\(\\log t\\), this parallelism provides a graphical check for the PH assumption.'
                }
            ]
        },

        // ===== SECTION 2: Cox's Partial Likelihood Innovation =====
        {
            id: 'ch15-sec02',
            title: "Cox's Partial Likelihood Innovation",
            content: `
                <h2>Cox's Partial Likelihood Innovation</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Key Insight</div>
                    <div class="env-body">
                        <p>
                            The Cox model specifies the hazard as \\(h_0(t) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})\\),
                            but \\(h_0(t)\\) is left completely unspecified. How can we estimate
                            \\(\\boldsymbol{\\beta}\\) without knowing \\(h_0(t)\\)? Cox's 1972 breakthrough was
                            to construct a <em>partial likelihood</em> that depends only on
                            \\(\\boldsymbol{\\beta}\\) and the ordering of event times, with \\(h_0(t)\\)
                            canceling out entirely.
                        </p>
                    </div>
                </div>

                <p>
                    Assume for now that all event times are distinct (no ties). Order the observed event times as
                    \\(t_{(1)} < t_{(2)} < \\cdots < t_{(D)}\\), where \\(D\\) is the number of events. At each event
                    time \\(t_{(j)}\\), define the <strong>risk set</strong> \\(\\mathcal{R}(t_{(j)})\\) as the set
                    of all subjects who are still alive and uncensored just before \\(t_{(j)}\\).
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.2 (Cox Partial Likelihood)</div>
                    <div class="env-body">
                        <p>
                            Let subject \\((j)\\) be the individual who experiences the event at time \\(t_{(j)}\\),
                            with covariate vector \\(\\mathbf{x}_{(j)}\\). The <strong>Cox partial likelihood</strong> is
                        </p>
                        \\[
                            L(\\boldsymbol{\\beta}) = \\prod_{j=1}^{D}
                            \\frac{\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_{(j)})}
                            {\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)}.
                        \\]
                        <p>
                            The corresponding <strong>partial log-likelihood</strong> is
                        </p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}) = \\sum_{j=1}^{D}
                            \\left[
                                \\boldsymbol{\\beta}^\\top \\mathbf{x}_{(j)}
                                - \\log \\sum_{\\ell \\in \\mathcal{R}(t_{(j)})}
                                  \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)
                            \\right].
                        \\]
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Derivation of the Partial Likelihood</div>
                    <div class="env-body">
                        <p>
                            Consider the conditional probability that subject \\((j)\\) is the one who fails at
                            \\(t_{(j)}\\), given that exactly one failure occurs at \\(t_{(j)}\\) and given the risk set
                            \\(\\mathcal{R}(t_{(j)})\\):
                        </p>
                        \\[
                            P\\bigl(\\text{subject } (j) \\text{ fails} \\mid \\text{one failure at } t_{(j)},\\,
                            \\mathcal{R}(t_{(j)})\\bigr)
                            = \\frac{h(t_{(j)} \\mid \\mathbf{x}_{(j)})}
                                   {\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} h(t_{(j)} \\mid \\mathbf{x}_\\ell)}.
                        \\]
                        <p>
                            Substituting \\(h(t \\mid \\mathbf{x}) = h_0(t)\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x})\\):
                        </p>
                        \\[
                            = \\frac{h_0(t_{(j)}) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_{(j)})}
                                   {\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} h_0(t_{(j)}) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)}
                            = \\frac{\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_{(j)})}
                                   {\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)}.
                        \\]
                        <p>
                            The baseline hazard \\(h_0(t_{(j)})\\) cancels from the numerator and denominator. The
                            partial likelihood is the product of these conditional probabilities over all event times.
                        </p>
                    </div>
                    <div class="qed">&marker;</div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 15.1 (Score Equations and Information)</div>
                    <div class="env-body">
                        <p>
                            The score function (gradient of the partial log-likelihood) is
                        </p>
                        \\[
                            U(\\boldsymbol{\\beta}) = \\frac{\\partial \\ell}{\\partial \\boldsymbol{\\beta}}
                            = \\sum_{j=1}^{D}
                            \\left[
                                \\mathbf{x}_{(j)} - \\bar{\\mathbf{x}}(\\boldsymbol{\\beta}, t_{(j)})
                            \\right],
                        \\]
                        <p>
                            where \\(\\bar{\\mathbf{x}}(\\boldsymbol{\\beta}, t) = \\frac{\\sum_{\\ell \\in \\mathcal{R}(t)} \\mathbf{x}_\\ell \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)}{\\sum_{\\ell \\in \\mathcal{R}(t)} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)}\\)
                            is the weighted mean of covariates in the risk set at time \\(t\\).
                        </p>
                        <p>
                            The observed information matrix (negative Hessian) is
                        </p>
                        \\[
                            \\mathcal{I}(\\boldsymbol{\\beta}) = -\\frac{\\partial^2 \\ell}{\\partial \\boldsymbol{\\beta}\\, \\partial \\boldsymbol{\\beta}^\\top}
                            = \\sum_{j=1}^{D} \\mathbf{V}(\\boldsymbol{\\beta}, t_{(j)}),
                        \\]
                        <p>
                            where \\(\\mathbf{V}(\\boldsymbol{\\beta}, t)\\) is the weighted variance-covariance matrix
                            of covariates in the risk set at time \\(t\\), with weights \\(\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)\\).
                        </p>
                    </div>
                </div>

                <p>
                    The maximum partial likelihood estimator \\(\\hat{\\boldsymbol{\\beta}}\\) solves
                    \\(U(\\hat{\\boldsymbol{\\beta}}) = \\mathbf{0}\\). Since the partial log-likelihood is concave,
                    Newton-Raphson iterations converge reliably:
                </p>
                \\[
                    \\boldsymbol{\\beta}^{(k+1)} = \\boldsymbol{\\beta}^{(k)}
                    + \\mathcal{I}(\\boldsymbol{\\beta}^{(k)})^{-1} U(\\boldsymbol{\\beta}^{(k)}).
                \\]

                <div class="env-block theorem">
                    <div class="env-title">Theorem 15.2 (Asymptotic Properties)</div>
                    <div class="env-body">
                        <p>
                            Under standard regularity conditions, the maximum partial likelihood estimator
                            \\(\\hat{\\boldsymbol{\\beta}}\\) is consistent and asymptotically normal:
                        </p>
                        \\[
                            \\sqrt{n}\\bigl(\\hat{\\boldsymbol{\\beta}} - \\boldsymbol{\\beta}_0\\bigr)
                            \\xrightarrow{d} N\\bigl(\\mathbf{0},\\, \\boldsymbol{\\Sigma}\\bigr),
                        \\]
                        <p>
                            where \\(\\boldsymbol{\\Sigma}\\) is the inverse of the expected information per observation.
                            In practice, the variance is estimated by \\(\\widehat{\\text{Var}}(\\hat{\\boldsymbol{\\beta}}) = \\mathcal{I}(\\hat{\\boldsymbol{\\beta}})^{-1}\\).
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 15.2 (Three Test Statistics)</div>
                    <div class="env-body">
                        <p>
                            Three asymptotically equivalent tests for \\(H_0: \\boldsymbol{\\beta} = \\boldsymbol{\\beta}_0\\) are available:
                        </p>
                        <ul>
                            <li><strong>Wald test:</strong> \\(W = (\\hat{\\boldsymbol{\\beta}} - \\boldsymbol{\\beta}_0)^\\top \\mathcal{I}(\\hat{\\boldsymbol{\\beta}}) (\\hat{\\boldsymbol{\\beta}} - \\boldsymbol{\\beta}_0) \\sim \\chi^2_p\\)</li>
                            <li><strong>Score (log-rank) test:</strong> \\(S = U(\\boldsymbol{\\beta}_0)^\\top \\mathcal{I}(\\boldsymbol{\\beta}_0)^{-1} U(\\boldsymbol{\\beta}_0) \\sim \\chi^2_p\\)</li>
                            <li><strong>Likelihood ratio test:</strong> \\(G = 2[\\ell(\\hat{\\boldsymbol{\\beta}}) - \\ell(\\boldsymbol{\\beta}_0)] \\sim \\chi^2_p\\)</li>
                        </ul>
                        <p>
                            The score test at \\(\\boldsymbol{\\beta}_0 = \\mathbf{0}\\) is numerically equivalent to the
                            log-rank test, providing a beautiful connection between nonparametric and semiparametric survival methods.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.2 (Worked Partial Likelihood Computation)</div>
                    <div class="env-body">
                        <p>
                            Consider 5 subjects with data (time, status, covariate \\(x\\)):
                            (1, 1, 0.5), (2, 0, 1.2), (3, 1, 0.8), (5, 1, 1.5), (6, 0, 0.3).
                            Event times are \\(t_{(1)} = 1, t_{(2)} = 3, t_{(3)} = 5\\). For a given \\(\\beta\\):
                        </p>
                        <ul>
                            <li>At \\(t = 1\\): Risk set = {1, 2, 3, 4, 5}. Contribution = \\(\\frac{e^{0.5\\beta}}{e^{0.5\\beta} + e^{1.2\\beta} + e^{0.8\\beta} + e^{1.5\\beta} + e^{0.3\\beta}}\\).</li>
                            <li>At \\(t = 3\\): Risk set = {3, 4, 5} (subjects 1 died, 2 censored at \\(t=2\\)). Contribution = \\(\\frac{e^{0.8\\beta}}{e^{0.8\\beta} + e^{1.5\\beta} + e^{0.3\\beta}}\\).</li>
                            <li>At \\(t = 5\\): Risk set = {4, 5}. Contribution = \\(\\frac{e^{1.5\\beta}}{e^{1.5\\beta} + e^{0.3\\beta}}\\).</li>
                        </ul>
                        <p>
                            The partial likelihood is the product of these three fractions. Maximizing over \\(\\beta\\)
                            yields the MPLE. Note how censored observations contribute through the risk set denominators
                            but never appear in the numerators.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'In the partial likelihood formula, explain the role of censored observations. Why do they not appear in the numerator of any term, yet they still contribute information about \\(\\boldsymbol{\\beta}\\)?',
                    hint: 'Think about the risk set. Censored subjects are at risk up until their censoring time.',
                    solution: 'Censored observations do not experience the event, so they never contribute to the numerator of the partial likelihood (which represents the conditional probability that a specific subject fails). However, they appear in the denominator of every partial likelihood term for event times before their censoring time, because they are still at risk. This increases the denominator, effectively diluting the conditional probability of failure for each at-risk subject. The covariates of censored subjects thus influence the weights in the denominator, providing information about \\(\\boldsymbol{\\beta}\\). If all censored subjects had high covariate values, this would make actual failures (which have lower covariates) look more surprising, shifting the MPLE.'
                },
                {
                    question: 'Show that when there is a single binary covariate \\(x \\in \\{0, 1\\}\\), the score equation \\(U(\\beta) = 0\\) at \\(\\beta = 0\\) gives the log-rank test statistic. Specifically, show that \\(U(0) = \\sum_{j=1}^{D} \\bigl[x_{(j)} - \\bar{x}(0, t_{(j)})\\bigr]\\) counts the discrepancy between observed and expected events in group 1.',
                    hint: 'At \\(\\beta = 0\\), all weights are equal (\\(e^0 = 1\\)), so \\(\\bar{x}(0, t)\\) is the simple proportion of group 1 subjects in the risk set.',
                    solution: 'At \\(\\beta = 0\\), the weighted mean \\(\\bar{x}(0, t_{(j)}) = \\frac{\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} x_\\ell}{|\\mathcal{R}(t_{(j)})|}\\) is the proportion of group 1 subjects in the risk set. The score becomes \\(U(0) = \\sum_{j=1}^D [x_{(j)} - \\bar{x}(0, t_{(j)})]\\). Each term \\(x_{(j)} \\in \\{0, 1\\}\\) equals 1 if the event at \\(t_{(j)}\\) occurred in group 1 and 0 otherwise. Thus \\(\\sum_j x_{(j)} = O_1\\) is the observed number of events in group 1, and \\(\\sum_j \\bar{x}(0, t_{(j)}) = E_1\\) is the expected number under the null. So \\(U(0) = O_1 - E_1\\), which is exactly the numerator of the log-rank test statistic. The information \\(\\mathcal{I}(0) = \\text{Var}(O_1 - E_1)\\), giving the standard log-rank chi-squared statistic \\(U(0)^2 / \\mathcal{I}(0)\\).'
                },
                {
                    question: 'Consider the data from Example 15.2. Compute \\(\\ell(\\beta)\\) for \\(\\beta = 0\\) and \\(\\beta = 1\\). Which value gives a larger partial log-likelihood? What does this suggest about \\(\\hat{\\beta}\\)?',
                    hint: 'Substitute the covariate values into the partial likelihood formula. At \\(\\beta = 0\\), all exponentials equal 1.',
                    solution: 'At \\(\\beta = 0\\): All \\(e^{\\beta x_i} = 1\\). Term 1: \\(1/5 = 0.2\\). Term 2: \\(1/3 \\approx 0.333\\). Term 3: \\(1/2 = 0.5\\). So \\(L(0) = 0.2 \\times 0.333 \\times 0.5 = 0.0333\\), giving \\(\\ell(0) = \\ln(0.0333) \\approx -3.401\\). At \\(\\beta = 1\\): \\(e^{x_i}\\) values are \\(e^{0.5} \\approx 1.649\\), \\(e^{1.2} \\approx 3.320\\), \\(e^{0.8} \\approx 2.226\\), \\(e^{1.5} \\approx 4.482\\), \\(e^{0.3} \\approx 1.350\\). Term 1: \\(1.649 / (1.649+3.320+2.226+4.482+1.350) = 1.649/13.027 \\approx 0.127\\). Term 2: \\(2.226/(2.226+4.482+1.350) = 2.226/8.058 \\approx 0.276\\). Term 3: \\(4.482/(4.482+1.350) = 4.482/5.832 \\approx 0.769\\). So \\(L(1) \\approx 0.127 \\times 0.276 \\times 0.769 \\approx 0.0269\\), giving \\(\\ell(1) \\approx -3.614\\). Since \\(\\ell(0) > \\ell(1)\\), the partial log-likelihood is higher at \\(\\beta = 0\\). This suggests \\(\\hat{\\beta}\\) is closer to 0 (or possibly negative), meaning the covariate has a weak or no effect in this small sample.'
                }
            ]
        },

        // ===== SECTION 3: Breslow and Efron Tie-Breaking =====
        {
            id: 'ch15-sec03',
            title: 'Breslow and Efron Tie-Breaking',
            content: `
                <h2>Breslow and Efron Tie-Breaking</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why Ties Are Problematic</div>
                    <div class="env-body">
                        <p>
                            Cox's partial likelihood assumes continuous survival times, implying that ties (multiple
                            events at exactly the same time) occur with probability zero. In practice, however, event
                            times are often recorded in discrete units (days, months), and ties are common. The partial
                            likelihood must be modified to handle this. Two principal approaches exist: the Breslow
                            approximation (the default in most software) and the more accurate Efron approximation.
                        </p>
                    </div>
                </div>

                <p>
                    Suppose at event time \\(t_{(j)}\\), there are \\(d_j\\) simultaneous events. Let
                    \\(\\mathcal{D}_j\\) denote the set of subjects who fail at \\(t_{(j)}\\), with
                    \\(|\\mathcal{D}_j| = d_j\\), and let
                    \\(\\mathbf{s}_j = \\sum_{\\ell \\in \\mathcal{D}_j} \\mathbf{x}_\\ell\\) be the sum of their
                    covariate vectors.
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.3 (Breslow Approximation)</div>
                    <div class="env-body">
                        <p>
                            The <strong>Breslow (1974) approximation</strong> to the partial likelihood is
                        </p>
                        \\[
                            L_B(\\boldsymbol{\\beta}) = \\prod_{j=1}^{D^*}
                            \\frac{\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{s}_j)}
                            {\\left[\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)\\right]^{d_j}},
                        \\]
                        <p>
                            where \\(D^*\\) is the number of distinct event times. This treats each tied event as if the
                            full risk set were available for each one, ignoring that subjects who fail simultaneously
                            are effectively being removed.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.4 (Efron Approximation)</div>
                    <div class="env-body">
                        <p>
                            The <strong>Efron (1977) approximation</strong> adjusts the risk set denominator
                            progressively:
                        </p>
                        \\[
                            L_E(\\boldsymbol{\\beta}) = \\prod_{j=1}^{D^*}
                            \\frac{\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{s}_j)}
                            {\\prod_{k=0}^{d_j - 1}
                            \\left[
                                \\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)
                                - \\frac{k}{d_j} \\sum_{\\ell \\in \\mathcal{D}_j} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)
                            \\right]}.
                        \\]
                        <p>
                            This averages over all possible orderings of the tied events, progressively removing a fraction
                            of the tied subjects from the risk set.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 15.3 (Comparison of Tie-Breaking Methods)</div>
                    <div class="env-body">
                        <p>
                            When there are no ties (\\(d_j = 1\\) for all \\(j\\)), both approximations reduce to the
                            exact partial likelihood. With mild ties, both give very similar results. With heavy ties,
                            the Efron method is generally preferred because:
                        </p>
                        <ul>
                            <li>It is a better approximation to the exact marginal likelihood (computed by considering
                            all \\(d_j!\\) orderings of tied events).</li>
                            <li>Breslow tends to bias regression coefficients toward zero when ties are heavy.</li>
                            <li>Efron has a computational cost of \\(O(D^* \\cdot \\max_j d_j)\\), only slightly more
                            than Breslow's \\(O(D^*)\\).</li>
                        </ul>
                        <p>
                            The exact method due to Kalbfleisch and Prentice is available but requires enumerating all
                            permutations of tied events, making it computationally prohibitive when \\(d_j\\) is large.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.3 (Breslow vs. Efron with Two Tied Events)</div>
                    <div class="env-body">
                        <p>
                            Suppose at time \\(t = 3\\), subjects A (\\(x_A = 1\\)) and B (\\(x_B = 2\\)) both fail,
                            with risk set \\(\\{A, B, C\\}\\) where \\(x_C = 0.5\\). Let \\(R = e^\\beta + e^{2\\beta} + e^{0.5\\beta}\\) and \\(D_{\\text{sum}} = e^\\beta + e^{2\\beta}\\).
                        </p>
                        <p><strong>Breslow:</strong> Contribution = \\(\\frac{e^{3\\beta}}{R^2}\\).</p>
                        <p><strong>Efron:</strong> Contribution = \\(\\frac{e^{3\\beta}}{R \\cdot (R - \\frac{1}{2} D_{\\text{sum}})}\\).</p>
                        <p>
                            The Efron denominator is smaller than the Breslow denominator (since \\(R - \\frac{1}{2}D_{\\text{sum}} < R\\)),
                            giving a larger likelihood contribution. This reflects the fact that after one of the two tied subjects
                            fails, the risk set for the second should be smaller.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Consider event time \\(t^*\\) with \\(d = 3\\) tied events and risk set of size \\(n = 10\\). If all subjects have the same covariate value \\(x = 1\\), show that the Breslow and Efron contributions differ. Express each as a function of \\(\\beta\\).',
                    hint: 'When all covariates are equal, the exponentials cancel in ratios. But the risk set adjustments still differ.',
                    solution: 'With all \\(x_i = 1\\), let \\(e^\\beta = c\\). Then the numerator for both is \\(e^{3\\beta} = c^3\\). For Breslow: denominator = \\((10c)^3 = 1000 c^3\\), so contribution = \\(c^3 / (1000 c^3) = 1/1000\\). For Efron: denominator = \\(10c \\cdot (10c - \\frac{1}{3} \\cdot 3c) \\cdot (10c - \\frac{2}{3} \\cdot 3c) = 10c \\cdot 9c \\cdot 8c = 720 c^3\\), so contribution = \\(c^3 / (720 c^3) = 1/720\\). Note that \\(1/720 > 1/1000\\), so the Efron likelihood is higher. The exact contribution (averaging over \\(3! = 6\\) orderings) is \\(1/(10 \\cdot 9 \\cdot 8) = 1/720\\), which matches Efron exactly when covariates are identical. This demonstrates that Efron is a better approximation.'
                },
                {
                    question: 'Explain why heavy ties can bias the Breslow estimator toward zero. In what practical settings would you expect heavy ties, and which approximation would you recommend?',
                    hint: 'Think about what happens to the denominator when ties inflate the risk set artificially.',
                    solution: 'The Breslow approximation raises the full risk set sum to the power \\(d_j\\), which overstates the effective risk-set size for the second, third, etc. tied events (since those subjects should have been partially removed). This inflated denominator makes each event "less surprising," reducing the evidence for any covariate effect and biasing \\(\\hat{\\beta}\\) toward zero. Heavy ties arise commonly in: (1) survival times recorded as integers (e.g., months), (2) large registry studies with coarse time scales, (3) grouped survival data. In such settings, the Efron approximation (or the exact method for moderate tie sizes) is recommended. Most modern software (R\'s coxph, Stata\'s stcox) default to Efron. A rule of thumb: if the maximum number of tied events at any time exceeds 10-15% of the risk set, the choice of tie-handling method can materially affect the results.'
                }
            ]
        },

        // ===== SECTION 4: Diagnostics: Checking the PH Assumption =====
        {
            id: 'ch15-sec04',
            title: 'Diagnostics: Checking the PH Assumption',
            content: `
                <h2>Diagnostics: Checking the PH Assumption</h2>

                <p>
                    The proportional hazards assumption is the backbone of the Cox model, and violations can
                    invalidate all inferences. This section presents the principal diagnostic tools: graphical
                    checks, scaled Schoenfeld residuals, and formal hypothesis tests.
                </p>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.5 (Schoenfeld Residuals)</div>
                    <div class="env-body">
                        <p>
                            At each event time \\(t_{(j)}\\), the <strong>Schoenfeld residual</strong> for covariate \\(k\\) is
                        </p>
                        \\[
                            r_{jk}^S = x_{(j)k} - \\bar{x}_k(\\hat{\\boldsymbol{\\beta}}, t_{(j)}),
                        \\]
                        <p>
                            where \\(x_{(j)k}\\) is the \\(k\\)-th covariate of the subject who failed at \\(t_{(j)}\\),
                            and \\(\\bar{x}_k\\) is the weighted mean of covariate \\(k\\) over the risk set. The vector
                            \\(\\mathbf{r}_j^S = \\mathbf{x}_{(j)} - \\bar{\\mathbf{x}}(\\hat{\\boldsymbol{\\beta}}, t_{(j)})\\)
                            is the Schoenfeld residual vector.
                        </p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 15.2 (Properties of Schoenfeld Residuals)</div>
                    <div class="env-body">
                        <p>
                            Under the fitted Cox model, the Schoenfeld residuals satisfy:
                        </p>
                        <ul>
                            <li>\\(\\sum_{j=1}^{D} \\mathbf{r}_j^S = U(\\hat{\\boldsymbol{\\beta}}) = \\mathbf{0}\\) (they sum to the score at the MLE).</li>
                            <li>They are uncorrelated with each other (since they are derived from independent conditional contributions).</li>
                            <li>Each \\(r_{jk}^S\\) is associated with a specific event time \\(t_{(j)}\\), making them natural for detecting time-varying effects.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.6 (Scaled Schoenfeld Residuals)</div>
                    <div class="env-body">
                        <p>
                            The <strong>scaled Schoenfeld residuals</strong> (Grambsch and Therneau, 1994) are defined as
                        </p>
                        \\[
                            r_{jk}^{S*} = D \\cdot [\\mathcal{I}(\\hat{\\boldsymbol{\\beta}})^{-1}]_{kk} \\cdot r_{jk}^S + \\hat{\\beta}_k,
                        \\]
                        <p>
                            where \\(D\\) is the total number of events. Under the PH assumption, the scaled residuals
                            \\(r_{jk}^{S*}\\) have expected value \\(\\beta_k\\) at every event time. If PH fails and the
                            true coefficient is \\(\\beta_k(t)\\), then \\(E[r_{jk}^{S*}] \\approx \\beta_k(t_{(j)})\\),
                            so a plot of \\(r_{jk}^{S*}\\) against time traces out the time-varying coefficient.
                        </p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 15.3 (Grambsch-Therneau Test for Non-Proportionality)</div>
                    <div class="env-body">
                        <p>
                            The test for non-proportional hazards is based on the correlation between the scaled
                            Schoenfeld residuals and a function of time \\(g(t)\\) (typically \\(g(t) = t\\),
                            \\(g(t) = \\log t\\), or the Kaplan-Meier estimate \\(g(t) = 1 - \\hat{S}(t)\\)).
                            Under \\(H_0\\): proportional hazards hold, the test statistic
                        </p>
                        \\[
                            T_k = \\frac{\\left[\\sum_{j=1}^{D} (g(t_{(j)}) - \\bar{g}) \\, r_{jk}^S \\right]^2}
                            {\\widehat{\\text{Var}}\\left[\\sum_{j=1}^{D} (g(t_{(j)}) - \\bar{g}) \\, r_{jk}^S \\right]}
                        \\]
                        <p>
                            follows a \\(\\chi^2_1\\) distribution asymptotically. A significant result indicates that
                            the effect of covariate \\(k\\) changes over time.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 15.4 (Graphical Diagnostics)</div>
                    <div class="env-body">
                        <p>
                            The three main graphical PH diagnostics are:
                        </p>
                        <ul>
                            <li><strong>Log-log survival plot:</strong> Plot \\(\\log(-\\log \\hat{S}(t))\\) vs. \\(\\log t\\) for each group. Under PH, curves should be parallel.</li>
                            <li><strong>Scaled Schoenfeld residual plot:</strong> Plot \\(r_{jk}^{S*}\\) vs. \\(t_{(j)}\\) with a LOWESS smooth. A flat smooth centered at \\(\\hat{\\beta}_k\\) supports PH; a systematic trend indicates time-varying effects.</li>
                            <li><strong>Observed vs. expected plot:</strong> Compare the observed survival curve with the Cox model-predicted curve for each group.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.4 (Interpreting a Schoenfeld Residual Plot)</div>
                    <div class="env-body">
                        <p>
                            Suppose we fit a Cox model with treatment as a single covariate. The scaled Schoenfeld residuals
                            are plotted against time with a LOWESS smooth. If the smooth shows a decreasing trend
                            (starting above \\(\\hat{\\beta}\\) and ending below it), this indicates that the treatment
                            effect is strong initially but diminishes over time. This pattern is common for surgical
                            interventions (high initial risk followed by long-term benefit) or for drugs whose efficacy
                            wanes. The appropriate remedy might be a time-varying coefficient (Section 5) or a stratified model (Section 6).
                        </p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch15-schoenfeld-residuals',
                    title: 'Scaled Schoenfeld Residuals Over Time',
                    description: 'Visualize scaled Schoenfeld residuals with a LOWESS-like smooth. Toggle between PH-compliant data and PH-violating data to see how the smooth reveals time-varying effects.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 40, originX: 70, originY: 350
                        });

                        var phViolation = 0;
                        var nEvents = 40;

                        function generateResiduals(violation) {
                            var residuals = [];
                            for (var i = 0; i < nEvents; i++) {
                                var t = 0.5 + i * (9.5 / nEvents) + (Math.random() - 0.5) * 0.3;
                                var beta0 = 0.8;
                                // Under PH: residuals centered around beta0
                                // Under violation: residuals trend with time
                                var trend = violation * (t - 5) * 0.15;
                                var r = beta0 + trend + VizEngine.randomNormal(0, 0.4);
                                residuals.push({ t: t, r: r });
                            }
                            residuals.sort(function(a, b) { return a.t - b.t; });
                            return residuals;
                        }

                        var data = generateResiduals(phViolation);

                        function lowessSmooth(pts, bandwidth) {
                            var result = [];
                            var tMin = pts[0].t;
                            var tMax = pts[pts.length - 1].t;
                            for (var i = 0; i <= 50; i++) {
                                var tq = tMin + (tMax - tMin) * i / 50;
                                var sumW = 0, sumWR = 0;
                                for (var j = 0; j < pts.length; j++) {
                                    var u = Math.abs(pts[j].t - tq) / bandwidth;
                                    if (u >= 1) continue;
                                    var w = Math.pow(1 - u * u * u, 3);
                                    sumW += w;
                                    sumWR += w * pts[j].r;
                                }
                                if (sumW > 0) result.push({ t: tq, r: sumWR / sumW });
                            }
                            return result;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Custom axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(70, 350);
                            ctx.lineTo(550, 350);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(70, 20);
                            ctx.lineTo(70, 350);
                            ctx.stroke();

                            viz.screenText('Event Time', 310, 385, viz.colors.text, 13, 'center');
                            ctx.save();
                            ctx.translate(16, 185);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Scaled Schoenfeld Residual', 0, 0);
                            ctx.restore();

                            // Scale: time 0-10 on x, residual -1 to 2.5 on y
                            var tToX = function(t) { return 70 + t * 48; };
                            var rToY = function(r) { return 350 - (r + 1) * 94.3; };

                            // Time ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 10; t += 2) {
                                var sx = tToX(t);
                                ctx.fillText(t, sx, 354);
                            }

                            // Residual ticks
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var r = -0.5; r <= 2.0; r += 0.5) {
                                var sy = rToY(r);
                                if (sy < 20 || sy > 350) continue;
                                ctx.fillText(r.toFixed(1), 64, sy);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(70, sy);
                                ctx.lineTo(550, sy);
                                ctx.stroke();
                            }

                            // Reference line at beta_hat = 0.8
                            ctx.setLineDash([6, 4]);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            var yRef = rToY(0.8);
                            ctx.beginPath();
                            ctx.moveTo(70, yRef);
                            ctx.lineTo(550, yRef);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('\u03B2\u0302 = 0.80', 540, yRef - 12, viz.colors.yellow, 11, 'right');

                            // Plot residuals
                            for (var i = 0; i < data.length; i++) {
                                var px = tToX(data[i].t);
                                var py = rToY(data[i].r);
                                if (py < 20 || py > 350) continue;
                                ctx.fillStyle = viz.colors.blue + '99';
                                ctx.beginPath();
                                ctx.arc(px, py, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // LOWESS smooth
                            var smooth = lowessSmooth(data, 3.0);
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i < smooth.length; i++) {
                                var px = tToX(smooth[i].t);
                                var py = rToY(smooth[i].r);
                                if (py < 20 || py > 350) continue;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.arc(390, 30, 4, 0, Math.PI * 2);
                            ctx.fill();
                            viz.screenText('Scaled Schoenfeld residuals', 400, 30, viz.colors.blue, 11, 'left');
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(383, 48);
                            ctx.lineTo(397, 48);
                            ctx.stroke();
                            viz.screenText('LOWESS smooth', 400, 48, viz.colors.red, 11, 'left');

                            var label = phViolation === 0 ? 'PH holds: flat trend' : 'PH violated: slope = ' + phViolation.toFixed(1);
                            viz.screenText(label, 310, 15, viz.colors.white, 13, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'PH Violation Strength', -2.0, 2.0, phViolation, 0.1, function(val) {
                            phViolation = val;
                            data = generateResiduals(phViolation);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Regenerate Data', function() {
                            data = generateResiduals(phViolation);
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose a Grambsch-Therneau test for covariate "age" yields a \\(p\\)-value of 0.003 using \\(g(t) = \\log t\\). Interpret this result and describe how you would investigate further.',
                    hint: 'A significant test means the Schoenfeld residuals correlate with \\(\\log t\\). What does this imply about \\(\\beta_{\\text{age}}(t)\\)?',
                    solution: 'The small \\(p\\)-value (0.003) indicates strong evidence against the PH assumption for age. Specifically, the effect of age on the log-hazard is not constant over time; it varies as a function of \\(\\log t\\). To investigate further: (1) Plot the scaled Schoenfeld residuals for age against \\(\\log t\\) with a LOWESS smooth to visualize the shape of \\(\\beta_{\\text{age}}(t)\\). If the smooth increases, older age becomes an increasingly stronger risk factor over time; if it decreases, the age effect diminishes. (2) Plot log-log survival curves for different age groups to confirm non-parallelism. (3) Consider fitting an extended Cox model with a time-age interaction, e.g., \\(h(t) = h_0(t) \\exp(\\beta_1 \\cdot \\text{age} + \\beta_2 \\cdot \\text{age} \\cdot \\log t)\\). (4) Alternatively, stratify on age categories if the time-varying effect is complex.'
                },
                {
                    question: 'A researcher plots the log-log survival curves for two treatment groups and observes that the curves are parallel for the first 6 months but then cross. What does this tell you about the PH assumption? Propose a modeling strategy.',
                    hint: 'Crossing survival curves imply crossing hazard functions, which directly contradicts PH.',
                    solution: 'Crossing log-log survival curves directly violate the PH assumption, since under PH, \\(\\log[-\\log S(t|x)] = \\log H_0(t) + \\beta x\\) implies the curves are separated by a constant \\(\\beta\\) at all times and can never cross. The pattern described (parallel then crossing) suggests the treatment effect reverses at around 6 months. Possible modeling strategies: (1) Fit an extended Cox model with a time-treatment interaction using a step function: \\(h(t) = h_0(t)\\exp(\\beta_1 \\cdot \\text{trt} + \\beta_2 \\cdot \\text{trt} \\cdot I(t > 6))\\). The hazard ratio is \\(e^{\\beta_1}\\) before 6 months and \\(e^{\\beta_1 + \\beta_2}\\) after. (2) Fit separate Cox models in the two time intervals using a piecewise approach. (3) Use a parametric model (e.g., generalized gamma) that naturally accommodates crossing hazards. (4) Consider an accelerated failure time model, which does not require PH. In clinical reporting, present the hazard ratio separately for each time period with appropriate confidence intervals.'
                },
                {
                    question: 'Prove that the Schoenfeld residuals sum to zero, i.e., \\(\\sum_{j=1}^{D} r_{jk}^S = 0\\) for each covariate \\(k\\).',
                    hint: 'Relate the sum to the partial likelihood score function evaluated at \\(\\hat{\\boldsymbol{\\beta}}\\).',
                    solution: 'By definition, the Schoenfeld residual for covariate \\(k\\) at event time \\(t_{(j)}\\) is \\(r_{jk}^S = x_{(j)k} - \\bar{x}_k(\\hat{\\boldsymbol{\\beta}}, t_{(j)})\\). Summing over all event times: \\(\\sum_{j=1}^D r_{jk}^S = \\sum_{j=1}^D [x_{(j)k} - \\bar{x}_k(\\hat{\\boldsymbol{\\beta}}, t_{(j)})]\\). But this is exactly the \\(k\\)-th component of the score function: \\(U_k(\\hat{\\boldsymbol{\\beta}}) = \\sum_{j=1}^D [x_{(j)k} - \\bar{x}_k(\\hat{\\boldsymbol{\\beta}}, t_{(j)})]\\). Since \\(\\hat{\\boldsymbol{\\beta}}\\) is the MPLE, it satisfies the score equation \\(U(\\hat{\\boldsymbol{\\beta}}) = \\mathbf{0}\\). Therefore \\(\\sum_{j=1}^D r_{jk}^S = U_k(\\hat{\\boldsymbol{\\beta}}) = 0\\) for each \\(k\\).'
                }
            ]
        },

        // ===== SECTION 5: Extended Cox Model with Time-Varying Covariates =====
        {
            id: 'ch15-sec05',
            title: 'Extended Cox Model with Time-Varying Covariates',
            content: `
                <h2>Extended Cox Model with Time-Varying Covariates</h2>

                <div class="env-block intuition">
                    <div class="env-title">Motivation</div>
                    <div class="env-body">
                        <p>
                            Many real covariates change over time. A patient's blood pressure, a company's stock price,
                            or a country's GDP are not fixed at baseline; they evolve. The standard Cox model assumes
                            covariates are fixed; the <strong>extended Cox model</strong> relaxes this by allowing
                            covariates to be functions of time. This also provides a remedy for PH violations:
                            a time-varying coefficient \\(\\beta(t)\\) can be modeled as an interaction between the
                            covariate and a function of time.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.7 (Extended Cox Model)</div>
                    <div class="env-body">
                        <p>
                            The <strong>extended Cox model</strong> specifies the hazard as
                        </p>
                        \\[
                            h(t \\mid \\mathbf{x}(t)) = h_0(t) \\exp\\!\\bigl(\\boldsymbol{\\beta}^\\top \\mathbf{x}(t)\\bigr),
                        \\]
                        <p>
                            where \\(\\mathbf{x}(t)\\) is a (possibly time-varying) covariate vector. This includes
                            two important special cases:
                        </p>
                        <ul>
                            <li><strong>External time-varying covariates:</strong> \\(x_k(t)\\) is a measurable external
                            process (e.g., air pollution level, time-updated lab measurements).</li>
                            <li><strong>Time-varying coefficients:</strong> \\(x_k(t) = x_k \\cdot g(t)\\) for some function
                            \\(g(t)\\), giving an effective coefficient \\(\\beta_k \\cdot g(t)\\). For example,
                            \\(g(t) = \\log t\\) or \\(g(t) = I(t > t^*)\\).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">No Simple Hazard Ratio Interpretation</div>
                    <div class="env-body">
                        <p>
                            When \\(\\mathbf{x}(t)\\) varies with time, the hazard ratio
                            \\(\\exp(\\boldsymbol{\\beta}^\\top [\\mathbf{x}(t) - \\mathbf{x}^*(t)])\\) also varies with
                            time. The model is no longer "proportional hazards" in the classical sense, and
                            the simple HR interpretation is lost. However, the partial likelihood machinery
                            still works, with the covariate value \\(\\mathbf{x}_\\ell(t_{(j)})\\) used at each
                            event time.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.8 (Counting Process Notation)</div>
                    <div class="env-body">
                        <p>
                            Time-varying covariates require restructuring the data into
                            <strong>counting process</strong> (start, stop] format. Each subject \\(i\\) contributes
                            one or more rows of the form
                        </p>
                        \\[
                            (t_{\\text{start}},\\; t_{\\text{stop}},\\; \\delta,\\; \\mathbf{x}),
                        \\]
                        <p>
                            where the subject is at risk during \\((t_{\\text{start}}, t_{\\text{stop}}]\\),
                            \\(\\delta = 1\\) if the event occurs at \\(t_{\\text{stop}}\\) and 0 otherwise, and
                            \\(\\mathbf{x}\\) is the covariate vector that applies during this interval. A single
                            subject may have multiple rows if their covariates change at intermediate times.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.5 (Counting Process Data)</div>
                    <div class="env-body">
                        <p>
                            Subject A enters the study at time 0, has a lab measurement updated at time 3, and dies
                            at time 7. Their data in counting process format:
                        </p>
                        <table style="width:100%; border-collapse:collapse; margin:8px 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #4a4a7a;">
                                    <th style="padding:4px 8px; text-align:left; color:#8b949e;">Subject</th>
                                    <th style="padding:4px 8px; text-align:center; color:#8b949e;">Start</th>
                                    <th style="padding:4px 8px; text-align:center; color:#8b949e;">Stop</th>
                                    <th style="padding:4px 8px; text-align:center; color:#8b949e;">Event</th>
                                    <th style="padding:4px 8px; text-align:center; color:#8b949e;">Lab Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #1a1a40;">
                                    <td style="padding:4px 8px;">A</td>
                                    <td style="padding:4px 8px; text-align:center;">0</td>
                                    <td style="padding:4px 8px; text-align:center;">3</td>
                                    <td style="padding:4px 8px; text-align:center;">0</td>
                                    <td style="padding:4px 8px; text-align:center;">1.2</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">A</td>
                                    <td style="padding:4px 8px; text-align:center;">3</td>
                                    <td style="padding:4px 8px; text-align:center;">7</td>
                                    <td style="padding:4px 8px; text-align:center;">1</td>
                                    <td style="padding:4px 8px; text-align:center;">2.5</td>
                                </tr>
                            </tbody>
                        </table>
                        <p>
                            Subject A is in the risk set for events during \\((0, 3]\\) with lab value 1.2, and
                            during \\((3, 7]\\) with lab value 2.5. The event occurs at time 7 with the updated
                            covariate value.
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 15.5 (Partial Likelihood with Time-Varying Covariates)</div>
                    <div class="env-body">
                        <p>
                            The partial likelihood extends naturally: at each event time \\(t_{(j)}\\), the risk set
                            \\(\\mathcal{R}(t_{(j)})\\) consists of all subjects whose counting process interval contains
                            \\(t_{(j)}\\), and the covariate vector \\(\\mathbf{x}_\\ell(t_{(j)})\\) is the value
                            applicable at that time:
                        </p>
                        \\[
                            L(\\boldsymbol{\\beta}) = \\prod_{j=1}^{D}
                            \\frac{\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_{(j)}(t_{(j)}))}
                            {\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell(t_{(j)}))}.
                        \\]
                        <p>
                            All asymptotic results (consistency, normality, Wald/score/LRT tests) continue to hold
                            under appropriate martingale-based regularity conditions.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.6 (Modeling Non-PH with a Time Interaction)</div>
                    <div class="env-body">
                        <p>
                            If the PH diagnostic suggests that the treatment effect \\(\\beta_{\\text{trt}}\\) changes
                            linearly with log-time, we can model:
                        </p>
                        \\[
                            h(t) = h_0(t) \\exp\\bigl(\\beta_1 \\cdot \\text{trt} + \\beta_2 \\cdot \\text{trt} \\cdot \\log t\\bigr).
                        \\]
                        <p>
                            The time-varying hazard ratio is \\(\\text{HR}(t) = \\exp(\\beta_1 + \\beta_2 \\log t)\\).
                            If \\(\\beta_1 = -1.0\\) and \\(\\beta_2 = 0.3\\), then at \\(t = 1\\):
                            \\(\\text{HR} = e^{-1} \\approx 0.37\\), and at \\(t = 10\\):
                            \\(\\text{HR} = e^{-1 + 0.3 \\cdot 2.3} \\approx e^{-0.31} \\approx 0.73\\).
                            The treatment benefit diminishes over time but remains protective.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch15-counting-process',
                    title: 'Counting Process Data Visualization',
                    description: 'Visualize how subject-level data is split into counting process intervals with time-varying covariates. Each row in the restructured data is displayed as a horizontal segment.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 40, originX: 70, originY: 370
                        });

                        // Sample subjects with time-varying covariates
                        var subjects = [
                            {
                                id: 'A', intervals: [
                                    { start: 0, stop: 3, event: 0, x: 'Low' },
                                    { start: 3, stop: 8, event: 1, x: 'High' }
                                ]
                            },
                            {
                                id: 'B', intervals: [
                                    { start: 0, stop: 5, event: 0, x: 'Low' },
                                    { start: 5, stop: 10, event: 0, x: 'Low' }
                                ]
                            },
                            {
                                id: 'C', intervals: [
                                    { start: 0, stop: 2, event: 0, x: 'High' },
                                    { start: 2, stop: 4, event: 0, x: 'Low' },
                                    { start: 4, stop: 6, event: 1, x: 'High' }
                                ]
                            },
                            {
                                id: 'D', intervals: [
                                    { start: 0, stop: 7, event: 0, x: 'High' },
                                    { start: 7, stop: 9, event: 1, x: 'High' }
                                ]
                            },
                            {
                                id: 'E', intervals: [
                                    { start: 0, stop: 4, event: 0, x: 'Low' },
                                    { start: 4, stop: 6, event: 0, x: 'High' }
                                ]
                            }
                        ];

                        var highlightTime = 5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Counting Process Data: (Start, Stop] Intervals', 280, 15, viz.colors.white, 14, 'center');

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(100, 370);
                            ctx.lineTo(540, 370);
                            ctx.stroke();

                            // Time ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = 0; t <= 10; t += 1) {
                                var sx = 100 + t * 44;
                                ctx.fillText(t, sx, 374);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, 40);
                                ctx.lineTo(sx, 370);
                                ctx.stroke();
                            }
                            viz.screenText('Time', 320, 392, viz.colors.text, 12, 'center');

                            // Draw highlight time line
                            var hlX = 100 + highlightTime * 44;
                            ctx.strokeStyle = viz.colors.yellow + '66';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(hlX, 40);
                            ctx.lineTo(hlX, 370);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('t = ' + highlightTime.toFixed(1), hlX, 35, viz.colors.yellow, 11, 'center');

                            // Draw each subject
                            var yStart = 60;
                            var rowH = 55;
                            var colors = { Low: viz.colors.teal, High: viz.colors.orange };

                            for (var s = 0; s < subjects.length; s++) {
                                var subj = subjects[s];
                                var yRow = yStart + s * rowH;

                                // Subject label
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('Subject ' + subj.id, 90, yRow + 12);

                                var inRiskSet = false;
                                var currentX = '';

                                for (var k = 0; k < subj.intervals.length; k++) {
                                    var intv = subj.intervals[k];
                                    var x1 = 100 + intv.start * 44;
                                    var x2 = 100 + intv.stop * 44;
                                    var col = colors[intv.x];

                                    // Draw interval bar
                                    ctx.fillStyle = col + '55';
                                    ctx.fillRect(x1 + 2, yRow, x2 - x1 - 4, 24);
                                    ctx.strokeStyle = col;
                                    ctx.lineWidth = 2;
                                    ctx.strokeRect(x1 + 2, yRow, x2 - x1 - 4, 24);

                                    // Open circle at start (left boundary open)
                                    ctx.strokeStyle = col;
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    ctx.arc(x1 + 2, yRow + 12, 4, 0, Math.PI * 2);
                                    ctx.stroke();

                                    // Endpoint at stop
                                    if (intv.event === 1) {
                                        // X mark for event
                                        ctx.strokeStyle = viz.colors.red;
                                        ctx.lineWidth = 2.5;
                                        ctx.beginPath();
                                        ctx.moveTo(x2 - 6, yRow + 6);
                                        ctx.lineTo(x2 + 2, yRow + 18);
                                        ctx.stroke();
                                        ctx.beginPath();
                                        ctx.moveTo(x2 + 2, yRow + 6);
                                        ctx.lineTo(x2 - 6, yRow + 18);
                                        ctx.stroke();
                                    } else if (k === subj.intervals.length - 1) {
                                        // Censoring: vertical bar
                                        ctx.strokeStyle = viz.colors.text;
                                        ctx.lineWidth = 2;
                                        ctx.beginPath();
                                        ctx.moveTo(x2 - 2, yRow + 3);
                                        ctx.lineTo(x2 - 2, yRow + 21);
                                        ctx.stroke();
                                    }

                                    // Covariate label
                                    var labelX = (x1 + x2) / 2;
                                    ctx.fillStyle = col;
                                    ctx.font = '10px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'top';
                                    ctx.fillText('x=' + intv.x, labelX, yRow + 26);

                                    // Check if in risk set at highlight time
                                    if (highlightTime > intv.start && highlightTime <= intv.stop) {
                                        inRiskSet = true;
                                        currentX = intv.x;
                                    }
                                }

                                // Highlight if in risk set
                                if (inRiskSet) {
                                    ctx.fillStyle = viz.colors.yellow + '22';
                                    ctx.fillRect(92, yRow - 4, 450, 32);
                                    viz.screenText('In R(t), x=' + currentX, 530, yRow + 12, viz.colors.yellow, 10, 'left');
                                }
                            }

                            // Legend
                            ctx.fillStyle = viz.colors.teal + '55';
                            ctx.fillRect(120, 345, 20, 12);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(120, 345, 20, 12);
                            viz.screenText('Low', 146, 351, viz.colors.teal, 10, 'left');

                            ctx.fillStyle = viz.colors.orange + '55';
                            ctx.fillRect(190, 345, 20, 12);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.strokeRect(190, 345, 20, 12);
                            viz.screenText('High', 216, 351, viz.colors.orange, 10, 'left');

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(270, 345);
                            ctx.lineTo(280, 357);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(280, 345);
                            ctx.lineTo(270, 357);
                            ctx.stroke();
                            viz.screenText('Event', 286, 351, viz.colors.red, 10, 'left');

                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(334, 345);
                            ctx.lineTo(334, 357);
                            ctx.stroke();
                            viz.screenText('Censored', 340, 351, viz.colors.text, 10, 'left');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Highlight Time t', 0.5, 10.0, highlightTime, 0.5, function(val) {
                            highlightTime = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A clinical trial tracks patients with updated biomarker measurements every 3 months. Subject X has biomarker values of 2.1 (months 0-3), 3.5 (months 3-6), and 4.0 (months 6-9), and dies at month 9. Write the counting process data rows for Subject X and explain which covariate value would be used at each event time in the partial likelihood.',
                    hint: 'Each interval where the covariate changes creates a new row. The covariate value in the row is the one that applies during that interval.',
                    solution: 'Subject X\'s counting process data: Row 1: (0, 3, 0, 2.1); Row 2: (3, 6, 0, 3.5); Row 3: (6, 9, 1, 4.0). In the partial likelihood, Subject X contributes to the risk set denominator at every event time \\(t \\in (0, 9]\\). The covariate value used is: 2.1 for events at times in (0, 3], 3.5 for events at times in (3, 6], and 4.0 for events at times in (6, 9]. At Subject X\'s own event time \\(t = 9\\), the numerator uses the covariate value 4.0. This structure ensures that the partial likelihood uses the most recent covariate value at each event time, accurately reflecting the subject\'s changing risk profile.'
                },
                {
                    question: 'In the extended Cox model \\(h(t) = h_0(t)\\exp(\\beta_1 x + \\beta_2 x \\log t)\\), the time-varying hazard ratio is \\(\\text{HR}(t) = \\exp(\\beta_1 + \\beta_2 \\log t)\\). At what time \\(t^*\\) does the hazard ratio equal 1 (i.e., no treatment effect)? What happens for \\(t < t^*\\) and \\(t > t^*\\) when \\(\\beta_1 < 0\\) and \\(\\beta_2 > 0\\)?',
                    hint: 'Set \\(\\beta_1 + \\beta_2 \\log t^* = 0\\) and solve for \\(t^*\\).',
                    solution: 'Setting \\(\\text{HR}(t^*) = 1\\) means \\(\\beta_1 + \\beta_2 \\log t^* = 0\\), so \\(\\log t^* = -\\beta_1 / \\beta_2\\) and \\(t^* = \\exp(-\\beta_1 / \\beta_2)\\). When \\(\\beta_1 < 0\\) and \\(\\beta_2 > 0\\): For \\(t < t^*\\), we have \\(\\log t < -\\beta_1 / \\beta_2\\), so \\(\\beta_1 + \\beta_2 \\log t < 0\\), meaning \\(\\text{HR}(t) < 1\\). The treatment is beneficial (reduces hazard). For \\(t > t^*\\), we have \\(\\beta_1 + \\beta_2 \\log t > 0\\), so \\(\\text{HR}(t) > 1\\). The treatment becomes harmful (increases hazard). This pattern is common for interventions with an initial benefit that wears off and eventually reverses, such as certain surgical procedures where early risk reduction gives way to long-term complications. For example, if \\(\\beta_1 = -1.5\\) and \\(\\beta_2 = 0.5\\), then \\(t^* = e^3 \\approx 20.1\\) time units.'
                }
            ]
        },

        // ===== SECTION 6: Stratification and Interaction =====
        {
            id: 'ch15-sec06',
            title: 'Stratification and Interaction',
            content: `
                <h2>Stratification and Interaction</h2>

                <div class="env-block intuition">
                    <div class="env-title">When to Stratify</div>
                    <div class="env-body">
                        <p>
                            Stratification is a powerful tool for handling covariates that violate the PH assumption
                            but whose coefficient you do not need to estimate. By allowing each stratum to have its
                            own baseline hazard, the model accommodates non-proportional effects of the stratification
                            variable while still assuming proportional hazards for the remaining covariates.
                        </p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.9 (Stratified Cox Model)</div>
                    <div class="env-body">
                        <p>
                            Let the subjects be divided into \\(K\\) strata based on a categorical variable
                            (e.g., study center, age group). The <strong>stratified Cox model</strong> specifies
                        </p>
                        \\[
                            h_k(t \\mid \\mathbf{x}) = h_{0k}(t) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}),
                            \\quad k = 1, \\dots, K,
                        \\]
                        <p>
                            where each stratum \\(k\\) has its own baseline hazard \\(h_{0k}(t)\\), but the regression
                            coefficients \\(\\boldsymbol{\\beta}\\) are shared across strata.
                        </p>
                    </div>
                </div>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 15.3 (Stratified Partial Likelihood)</div>
                    <div class="env-body">
                        <p>
                            The partial likelihood for the stratified model is the product of stratum-specific
                            partial likelihoods:
                        </p>
                        \\[
                            L(\\boldsymbol{\\beta}) = \\prod_{k=1}^{K} L_k(\\boldsymbol{\\beta}),
                        \\]
                        <p>
                            where \\(L_k(\\boldsymbol{\\beta})\\) is the Cox partial likelihood computed using only the
                            subjects and event times within stratum \\(k\\). The baseline hazard \\(h_{0k}(t)\\) cancels
                            within each stratum, so only \\(\\boldsymbol{\\beta}\\) needs to be estimated.
                        </p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>
                            Since the strata have separate baseline hazards, risk sets are stratum-specific.
                            At each event time \\(t_{(j)}\\) in stratum \\(k\\), the conditional probability of
                            the observed failure is
                        </p>
                        \\[
                            \\frac{h_{0k}(t_{(j)}) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_{(j)})}
                            {\\sum_{\\ell \\in \\mathcal{R}_k(t_{(j)})} h_{0k}(t_{(j)}) \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)}
                            = \\frac{\\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_{(j)})}
                            {\\sum_{\\ell \\in \\mathcal{R}_k(t_{(j)})} \\exp(\\boldsymbol{\\beta}^\\top \\mathbf{x}_\\ell)}.
                        \\]
                        <p>
                            The product within each stratum gives \\(L_k(\\boldsymbol{\\beta})\\). Since the strata
                            contribute independent conditional probabilities, the total partial likelihood is
                            \\(\\prod_k L_k(\\boldsymbol{\\beta})\\).
                        </p>
                    </div>
                    <div class="qed">&marker;</div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 15.6 (No Coefficient for Stratification Variable)</div>
                    <div class="env-body">
                        <p>
                            The stratification variable does not appear as a covariate in the model; its effect is
                            absorbed into the stratum-specific baseline hazards \\(h_{0k}(t)\\). Therefore:
                        </p>
                        <ul>
                            <li>You cannot estimate a hazard ratio for the stratification variable itself.</li>
                            <li>This is appropriate when the variable is a nuisance confounder rather than a primary
                            predictor of interest.</li>
                            <li>The approach is analogous to stratification in the Mantel-Haenszel test or to fixed
                            effects in panel data.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 15.10 (Interactions in the Cox Model)</div>
                    <div class="env-body">
                        <p>
                            An <strong>interaction</strong> between covariates \\(x_1\\) and \\(x_2\\) is modeled by
                            including the product term:
                        </p>
                        \\[
                            h(t \\mid x_1, x_2) = h_0(t) \\exp(\\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_1 x_2).
                        \\]
                        <p>
                            The hazard ratio for \\(x_1\\) now depends on the level of \\(x_2\\):
                            \\(\\text{HR}(x_1 = 1 \\text{ vs. } 0 \\mid x_2) = \\exp(\\beta_1 + \\beta_3 x_2)\\).
                            This is sometimes called <strong>effect modification</strong>.
                        </p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.7 (Stratified vs. Interaction Model)</div>
                    <div class="env-body">
                        <p>
                            Consider a study of cancer survival with covariates treatment (trt) and stage (I-IV).
                            If PH is violated for stage:
                        </p>
                        <ul>
                            <li><strong>Stratified approach:</strong> \\(h_k(t) = h_{0k}(t) \\exp(\\beta \\cdot \\text{trt})\\) with
                            \\(k \\in \\{\\text{I, II, III, IV}\\}\\). Each stage gets its own baseline hazard; we estimate only
                            the treatment effect \\(\\beta\\), assumed common across stages.</li>
                            <li><strong>Interaction approach:</strong>
                            \\(h(t) = h_0(t) \\exp(\\beta_1 \\cdot \\text{trt} + \\boldsymbol{\\gamma}^\\top \\mathbf{z}_{\\text{stage}} + \\boldsymbol{\\delta}^\\top (\\text{trt} \\times \\mathbf{z}_{\\text{stage}}))\\),
                            where \\(\\mathbf{z}_{\\text{stage}}\\) are stage dummies. This allows the treatment effect to
                            differ by stage while keeping a single baseline hazard.</li>
                        </ul>
                        <p>
                            The stratified model is preferred when stage violates PH in a complex way (non-proportional
                            baseline hazards). The interaction model is preferred when you want to estimate and report
                            stage-specific treatment effects.
                        </p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 15.4 (Testing Interaction)</div>
                    <div class="env-body">
                        <p>
                            To test whether the treatment effect differs across strata, fit two models:
                        </p>
                        <ul>
                            <li><strong>Restricted:</strong> Stratified Cox with a common \\(\\beta\\) (no interaction).</li>
                            <li><strong>Full:</strong> Stratified Cox with stratum-specific \\(\\beta_k\\) (or equivalently,
                            the stratified model with stratum-by-treatment interaction terms).</li>
                        </ul>
                        <p>
                            The likelihood ratio test statistic \\(G = 2[\\ell_{\\text{full}} - \\ell_{\\text{restricted}}] \\sim \\chi^2_{K-1}\\)
                            tests \\(H_0: \\beta_1 = \\cdots = \\beta_K\\).
                        </p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 15.7 (Practical Guidelines for Model Building)</div>
                    <div class="env-body">
                        <p>
                            A recommended workflow for Cox model building:
                        </p>
                        <ol>
                            <li>Fit the standard Cox model with all covariates of interest.</li>
                            <li>Check PH for each covariate using Schoenfeld residual tests and plots.</li>
                            <li>For covariates violating PH that are not of primary interest, stratify.</li>
                            <li>For covariates violating PH that are of primary interest, add time interactions or use the extended Cox model.</li>
                            <li>Test for interactions between key covariates.</li>
                            <li>Assess overall model fit using Cox-Snell residuals (plot the cumulative hazard of the Cox-Snell residuals; it should be approximately a 45-degree line).</li>
                            <li>Check for influential observations using dfbeta residuals.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 15.8 (Breslow Estimator of Baseline Cumulative Hazard)</div>
                    <div class="env-body">
                        <p>
                            After fitting the Cox model, the baseline cumulative hazard is estimated by the
                            <strong>Breslow estimator</strong>:
                        </p>
                        \\[
                            \\hat{H}_0(t) = \\sum_{t_{(j)} \\le t}
                            \\frac{d_j}{\\sum_{\\ell \\in \\mathcal{R}(t_{(j)})} \\exp(\\hat{\\boldsymbol{\\beta}}^\\top \\mathbf{x}_\\ell)},
                        \\]
                        <p>
                            where \\(d_j\\) is the number of events at \\(t_{(j)}\\). The baseline survival function is then
                            \\(\\hat{S}_0(t) = \\exp(-\\hat{H}_0(t))\\), and the survival for any covariate vector
                            \\(\\mathbf{x}\\) is \\(\\hat{S}(t \\mid \\mathbf{x}) = [\\hat{S}_0(t)]^{\\exp(\\hat{\\boldsymbol{\\beta}}^\\top \\mathbf{x})}\\).
                            This allows individual survival curves and median survival times to be estimated.
                        </p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A multicenter clinical trial has 5 centers. The PH assumption holds for the treatment effect but is violated for center (the baseline hazards differ markedly across centers). Describe the appropriate model and write the partial likelihood.',
                    hint: 'Stratify on center. Each center contributes its own partial likelihood with its own risk sets.',
                    solution: 'The appropriate model is a stratified Cox model: \\(h_k(t \\mid \\text{trt}) = h_{0k}(t)\\exp(\\beta \\cdot \\text{trt})\\) for \\(k = 1, \\dots, 5\\). Each center has its own baseline hazard \\(h_{0k}(t)\\), but the treatment effect \\(\\beta\\) is common across centers. The partial likelihood is \\(L(\\beta) = \\prod_{k=1}^5 L_k(\\beta)\\), where \\(L_k(\\beta) = \\prod_{j: t_{(j)} \\in \\text{center } k} \\frac{\\exp(\\beta \\cdot \\text{trt}_{(j)})}{\\sum_{\\ell \\in \\mathcal{R}_k(t_{(j)})} \\exp(\\beta \\cdot \\text{trt}_\\ell)}\\). The risk sets \\(\\mathcal{R}_k\\) only include subjects from center \\(k\\). This allows each center to have an arbitrarily different baseline risk pattern (reflecting differences in patient mix, local protocols, etc.) while pooling information about the treatment effect. The partial log-likelihood is \\(\\ell(\\beta) = \\sum_{k=1}^5 \\ell_k(\\beta)\\), and the MLE is found by setting the total score \\(\\sum_k U_k(\\beta) = 0\\).'
                },
                {
                    question: 'In a Cox model with covariates age and sex, you include an interaction: \\(h(t) = h_0(t)\\exp(\\beta_1 \\cdot \\text{age} + \\beta_2 \\cdot \\text{sex} + \\beta_3 \\cdot \\text{age} \\cdot \\text{sex})\\), where sex = 1 for female. If \\(\\hat{\\beta}_1 = 0.03\\), \\(\\hat{\\beta}_2 = -0.2\\), and \\(\\hat{\\beta}_3 = 0.01\\), interpret the effect of age separately for males and females.',
                    hint: 'For males (sex = 0), the age coefficient is just \\(\\beta_1\\). For females (sex = 1), it is \\(\\beta_1 + \\beta_3\\).',
                    solution: 'For males (sex = 0): The hazard model simplifies to \\(h(t) = h_0(t)\\exp(0.03 \\cdot \\text{age})\\). Each additional year of age multiplies the hazard by \\(\\exp(0.03) \\approx 1.030\\), a 3.0% increase per year. For females (sex = 1): The hazard is \\(h(t) = h_0(t)\\exp((0.03 + 0.01) \\cdot \\text{age} + (-0.2))\\), giving an age coefficient of \\(0.03 + 0.01 = 0.04\\). Each additional year of age multiplies the hazard by \\(\\exp(0.04) \\approx 1.041\\), a 4.1% increase per year. The interaction term \\(\\beta_3 = 0.01\\) indicates that the effect of aging on hazard is stronger for females than males. To determine whether this difference is statistically significant, we would test \\(H_0: \\beta_3 = 0\\) using a Wald test: \\(z = \\hat{\\beta}_3 / \\text{SE}(\\hat{\\beta}_3)\\). Note that the sex main effect \\(\\beta_2 = -0.2\\) gives the log-hazard-ratio for females vs. males at age 0, which is not directly interpretable; more meaningful is the HR at the mean age.'
                }
            ]
        }
    ]
});
