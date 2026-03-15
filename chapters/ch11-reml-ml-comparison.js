window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'REML, ML & Model Comparison',
    subtitle: 'Estimation Methods and Testing Variance Components',
    sections: [
        // ======= SECTION 1 =======
        {
            id: 'ch11-sec01',
            title: 'ML vs REML: The Key Difference',
            content: `
                <h2>ML vs REML: The Key Difference</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>In previous chapters we built mixed-effects models with random intercepts and slopes. Now we turn to the critical question: <em>how do we estimate the variance components</em> \\(\\sigma^2\\) and \\(\\boldsymbol{G}\\) that govern these models? Two competing paradigms, Maximum Likelihood (ML) and Restricted (or Residual) Maximum Likelihood (REML), give different answers. This chapter develops both estimation methods, derives their relationship, and explores the suite of tools for comparing and testing mixed models.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Degrees of Freedom and Variance Estimation</div>
                    <div class="env-body">
                        <p>Recall from elementary statistics that dividing by \\(n\\) instead of \\(n - p\\) when estimating variance leads to a biased estimate. The sample variance \\(s^2 = \\frac{1}{n-1}\\sum(y_i - \\bar{y})^2\\) corrects for the one degree of freedom lost in estimating the mean. In mixed models, ML estimation of variance components suffers from an analogous bias: it treats the fixed effects \\(\\boldsymbol{\\beta}\\) as known when maximizing the likelihood, thereby underestimating variance components. REML corrects this by integrating out the fixed effects before estimation.</p>
                    </div>
                </div>

                <h3>The Linear Mixed Model</h3>

                <p>Consider the general linear mixed model:</p>
                \\[
                    \\mathbf{y} = \\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{Z}\\mathbf{b} + \\boldsymbol{\\varepsilon}
                \\]
                <p>where \\(\\mathbf{b} \\sim N(\\mathbf{0}, \\mathbf{G})\\) and \\(\\boldsymbol{\\varepsilon} \\sim N(\\mathbf{0}, \\sigma^2 \\mathbf{I})\\), independently. The marginal distribution of \\(\\mathbf{y}\\) is:</p>
                \\[
                    \\mathbf{y} \\sim N(\\mathbf{X}\\boldsymbol{\\beta},\\; \\mathbf{V})
                    \\quad \\text{where} \\quad
                    \\mathbf{V} = \\mathbf{Z}\\mathbf{G}\\mathbf{Z}^\\top + \\sigma^2 \\mathbf{I}
                \\]
                <p>Let \\(\\boldsymbol{\\theta}\\) denote the vector of variance-covariance parameters that parameterize \\(\\mathbf{G}\\) (and possibly \\(\\sigma^2\\)). Both ML and REML estimate \\(\\boldsymbol{\\theta}\\), but they differ in the likelihood they maximize.</p>

                <h3>Maximum Likelihood (ML)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.1 (ML Log-Likelihood for LMM)</div>
                    <div class="env-body">
                        <p>The full marginal log-likelihood (up to an additive constant) is:</p>
                        \\[
                            \\ell_{\\text{ML}}(\\boldsymbol{\\beta}, \\boldsymbol{\\theta}) = -\\frac{1}{2}\\left[\\log|\\mathbf{V}| + (\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta})^\\top \\mathbf{V}^{-1}(\\mathbf{y} - \\mathbf{X}\\boldsymbol{\\beta}) + n\\log(2\\pi)\\right]
                        \\]
                        <p>ML maximizes this jointly over \\((\\boldsymbol{\\beta}, \\boldsymbol{\\theta})\\). For fixed \\(\\boldsymbol{\\theta}\\), the maximizer over \\(\\boldsymbol{\\beta}\\) is the GLS estimator:</p>
                        \\[
                            \\hat{\\boldsymbol{\\beta}}(\\boldsymbol{\\theta}) = (\\mathbf{X}^\\top \\mathbf{V}^{-1} \\mathbf{X})^{-1}\\mathbf{X}^\\top \\mathbf{V}^{-1}\\mathbf{y}
                        \\]
                        <p>Substituting this back gives the profiled log-likelihood, which depends only on \\(\\boldsymbol{\\theta}\\).</p>
                    </div>
                </div>

                <h3>Restricted Maximum Likelihood (REML)</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.2 (REML Log-Likelihood)</div>
                    <div class="env-body">
                        <p>The REML log-likelihood is obtained by integrating the fixed effects out of the full likelihood. This is equivalent to basing inference on the set of error contrasts \\(\\mathbf{K}^\\top\\mathbf{y}\\), where the columns of \\(\\mathbf{K}\\) span the null space of \\(\\mathbf{X}^\\top\\). The REML log-likelihood (up to a constant) is:</p>
                        \\[
                            \\ell_{\\text{REML}}(\\boldsymbol{\\theta}) = -\\frac{1}{2}\\left[\\log|\\mathbf{V}| + \\log|\\mathbf{X}^\\top \\mathbf{V}^{-1}\\mathbf{X}| + (\\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}})^\\top \\mathbf{V}^{-1}(\\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}})\\right]
                        \\]
                        <p>The critical difference is the additional term \\(\\log|\\mathbf{X}^\\top \\mathbf{V}^{-1}\\mathbf{X}|\\), which accounts for the loss of degrees of freedom from estimating \\(\\boldsymbol{\\beta}\\).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 11.1 (Unbiasedness of REML)</div>
                    <div class="env-body">
                        <p>In balanced designs, the REML estimator of a variance component \\(\\sigma^2_k\\) is unbiased, i.e., \\(E[\\hat{\\sigma}^2_{k,\\text{REML}}] = \\sigma^2_k\\). The ML estimator, in contrast, is downward biased:</p>
                        \\[
                            E[\\hat{\\sigma}^2_{k,\\text{ML}}] < \\sigma^2_k
                        \\]
                        <p>The magnitude of the bias depends on the number of fixed effects \\(p\\) relative to the sample size \\(n\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 11.1 (Simple Random Intercept)</div>
                    <div class="env-body">
                        <p>Consider a one-way random effects model with \\(J\\) groups each of size \\(n_j\\), total \\(N = \\sum n_j\\). The model is \\(y_{ij} = \\mu + b_j + \\varepsilon_{ij}\\) with \\(b_j \\sim N(0, \\sigma^2_b)\\) and \\(\\varepsilon_{ij} \\sim N(0, \\sigma^2)\\). For balanced data (\\(n_j \\equiv m\\)):</p>
                        \\[
                            \\hat{\\sigma}^2_{\\text{ML}} = \\frac{\\text{SSE}}{N}, \\quad
                            \\hat{\\sigma}^2_{\\text{REML}} = \\frac{\\text{SSE}}{N - J}
                        \\]
                        <p>and for the between-group variance:</p>
                        \\[
                            \\hat{\\sigma}^2_{b,\\text{ML}} = \\frac{\\text{SSB}/J - \\hat{\\sigma}^2/m}{m}, \\quad
                            \\hat{\\sigma}^2_{b,\\text{REML}} = \\frac{\\text{SSB}/(J-1) - \\hat{\\sigma}^2/m}{m}
                        \\]
                        <p>The REML estimates use \\(N-J\\) and \\(J-1\\) in the denominators, matching the ANOVA estimators and correctly accounting for degrees of freedom.</p>
                    </div>
                </div>

                <h3>When Does It Matter?</h3>

                <p>The practical difference between ML and REML diminishes as \\(n \\to \\infty\\) with \\(p\\) fixed: both are consistent and asymptotically equivalent. The distinction matters most when:</p>
                <ul>
                    <li><strong>Small samples</strong>: when \\(p/n\\) is non-negligible, the ML bias is substantial.</li>
                    <li><strong>Few groups</strong>: in mixed models with a small number of clusters, REML provides meaningfully better variance component estimates.</li>
                    <li><strong>Model comparison</strong>: ML and REML likelihoods are not directly comparable across models with different fixed effects. We discuss this in later sections.</li>
                </ul>

                <div class="viz-placeholder" data-viz="ch11-ml-vs-reml-bias"></div>
            `,
            visualizations: [
                {
                    id: 'ch11-ml-vs-reml-bias',
                    title: 'ML vs REML Variance Estimates by Sample Size',
                    description: 'Compare the bias of ML and REML variance estimators as a function of sample size. The slider controls the number of groups. Each button press generates new random data and computes both estimates. The true variance is shown as a dashed line.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 16, originX: 70, originY: 340
                        });

                        var nGroups = 5;
                        var trueVar = 4.0;
                        var trueBetweenVar = 2.0;
                        var nSims = 200;

                        function runSimulation() {
                            var nValues = [];
                            var mlBias = [];
                            var remlBias = [];

                            for (var sizeIdx = 0; sizeIdx < 10; sizeIdx++) {
                                var m = 3 + sizeIdx * 3;
                                var N = nGroups * m;
                                var mlSum = 0;
                                var remlSum = 0;

                                for (var sim = 0; sim < nSims; sim++) {
                                    var groupMeans = [];
                                    for (var j = 0; j < nGroups; j++) {
                                        groupMeans.push(VizEngine.randomNormal(0, Math.sqrt(trueBetweenVar)));
                                    }
                                    var data = [];
                                    var groupLabels = [];
                                    for (var j = 0; j < nGroups; j++) {
                                        for (var i = 0; i < m; i++) {
                                            data.push(groupMeans[j] + VizEngine.randomNormal(0, Math.sqrt(trueVar)));
                                            groupLabels.push(j);
                                        }
                                    }
                                    var grandMean = VizEngine.mean(data);
                                    var sse = 0;
                                    for (var j = 0; j < nGroups; j++) {
                                        var groupData = [];
                                        for (var k = 0; k < data.length; k++) {
                                            if (groupLabels[k] === j) groupData.push(data[k]);
                                        }
                                        var gm = VizEngine.mean(groupData);
                                        for (var k = 0; k < groupData.length; k++) {
                                            sse += (groupData[k] - gm) * (groupData[k] - gm);
                                        }
                                    }
                                    mlSum += sse / N;
                                    remlSum += sse / (N - nGroups);
                                }
                                nValues.push(nGroups * m);
                                mlBias.push(mlSum / nSims - trueVar);
                                remlBias.push(remlSum / nSims - trueVar);
                            }
                            return { nValues: nValues, mlBias: mlBias, remlBias: remlBias };
                        }

                        function draw() {
                            var result = runSimulation();
                            viz.clear();

                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(70, 340);
                            ctx.lineTo(540, 340);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(70, 340);
                            ctx.lineTo(70, 30);
                            ctx.stroke();

                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            var zeroY = 340 - (0 - (-1.5)) / 3.0 * 310;
                            ctx.beginPath();
                            ctx.moveTo(70, zeroY);
                            ctx.lineTo(540, zeroY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = 0; i < result.nValues.length; i++) {
                                var px = 70 + (i / (result.nValues.length - 1)) * 470;
                                ctx.fillText(result.nValues[i], px, 345);
                            }

                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var v = -1.5; v <= 1.5; v += 0.5) {
                                var py = 340 - (v - (-1.5)) / 3.0 * 310;
                                ctx.fillText(v.toFixed(1), 64, py);
                            }

                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            for (var i = 0; i < result.mlBias.length; i++) {
                                var px = 70 + (i / (result.nValues.length - 1)) * 470;
                                var py = 340 - (result.mlBias[i] - (-1.5)) / 3.0 * 310;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            for (var i = 0; i < result.mlBias.length; i++) {
                                var px = 70 + (i / (result.nValues.length - 1)) * 470;
                                var py = 340 - (result.mlBias[i] - (-1.5)) / 3.0 * 310;
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(px, py, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            for (var i = 0; i < result.remlBias.length; i++) {
                                var px = 70 + (i / (result.nValues.length - 1)) * 470;
                                var py = 340 - (result.remlBias[i] - (-1.5)) / 3.0 * 310;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            for (var i = 0; i < result.remlBias.length; i++) {
                                var px = 70 + (i / (result.nValues.length - 1)) * 470;
                                var py = 340 - (result.remlBias[i] - (-1.5)) / 3.0 * 310;
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath();
                                ctx.arc(px, py, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(350, 50, 12, 12);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('ML bias', 368, 61);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(350, 70, 12, 12);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('REML bias', 368, 81);

                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Zero bias (dashed)', 350, 100);

                            viz.screenText('Total sample size (N)', 300, 385, viz.colors.white, 13, 'center');
                            ctx.save();
                            ctx.translate(18, 185);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Bias (estimated - true)', 0, 0);
                            ctx.restore();

                            viz.screenText('Groups = ' + nGroups, 300, 18, viz.colors.yellow, 14, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Groups', 3, 20, nGroups, 1, function(val) {
                            nGroups = Math.round(val);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Resimulate', function() {
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider a balanced one-way random effects model with \\(J = 10\\) groups and \\(m = 5\\) observations per group. The ML estimate of the residual variance is \\(\\hat{\\sigma}^2_{\\text{ML}} = 3.6\\). Compute the REML estimate and state the percentage bias in the ML estimate.',
                    hint: 'The ML estimator divides SSE by \\(N\\), while REML divides by \\(N - J\\). Relate the two via the ratio \\(N/(N-J)\\).',
                    solution: 'With \\(N = 50\\) and \\(J = 10\\), we have \\(\\hat{\\sigma}^2_{\\text{REML}} = \\hat{\\sigma}^2_{\\text{ML}} \\cdot \\frac{N}{N - J} = 3.6 \\cdot \\frac{50}{40} = 4.5\\). The ML estimate is biased downward by a factor of \\(J/N = 10/50 = 20\\%\\). In general, \\(E[\\hat{\\sigma}^2_{\\text{ML}}] = \\sigma^2 \\cdot \\frac{N - J}{N}\\), so the percentage bias is \\(J/N \\times 100\\%\\).'
                },
                {
                    question: 'Explain why REML estimates cannot be used to compare models with different fixed effects structures using likelihood ratio tests, while ML estimates can.',
                    hint: 'Think about what "data" the REML likelihood is based on.',
                    solution: 'The REML likelihood is constructed from a set of \\(n - p\\) linearly independent error contrasts \\(\\mathbf{K}^\\top \\mathbf{y}\\) where \\(\\mathbf{K}\\) spans the null space of \\(\\mathbf{X}^\\top\\). When the fixed effects structure (i.e., \\(\\mathbf{X}\\)) changes between two models, the set of error contrasts changes as well. The two REML likelihoods are therefore based on different transformations of the data, making them incomparable. A likelihood ratio requires that both likelihoods be evaluated on the same data. ML likelihoods, which are based on the full data \\(\\mathbf{y}\\), do not suffer from this problem, and can be compared across models with different fixed effects. However, REML likelihoods can be compared for models that differ only in their random effects structure (same \\(\\mathbf{X}\\)).'
                }
            ]
        },

        // ======= SECTION 2 =======
        {
            id: 'ch11-sec02',
            title: 'The REML Correction Derivation',
            content: `
                <h2>The REML Correction Derivation</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Projecting Away Fixed Effects</div>
                    <div class="env-body">
                        <p>The key idea behind REML is elegant: rather than estimating \\(\\boldsymbol{\\beta}\\) and \\(\\boldsymbol{\\theta}\\) simultaneously, we first eliminate \\(\\boldsymbol{\\beta}\\) by working with a transformed version of \\(\\mathbf{y}\\) that is free of fixed effects. This is analogous to looking at residuals from an OLS fit (which no longer depend on \\(\\boldsymbol{\\beta}\\)), except done at the likelihood level.</p>
                    </div>
                </div>

                <h3>Construction via Error Contrasts</h3>

                <p>Let \\(\\mathbf{X}\\) be the \\(n \\times p\\) design matrix for fixed effects, with \\(\\operatorname{rank}(\\mathbf{X}) = p\\). Choose any \\(n \\times (n-p)\\) matrix \\(\\mathbf{K}\\) whose columns form a basis for the null space of \\(\\mathbf{X}^\\top\\), so that \\(\\mathbf{X}^\\top \\mathbf{K} = \\mathbf{0}\\). Then:</p>

                \\[
                    \\mathbf{K}^\\top \\mathbf{y} = \\mathbf{K}^\\top(\\mathbf{X}\\boldsymbol{\\beta} + \\mathbf{Z}\\mathbf{b} + \\boldsymbol{\\varepsilon}) = \\mathbf{K}^\\top(\\mathbf{Z}\\mathbf{b} + \\boldsymbol{\\varepsilon})
                \\]

                <p>The transformed data \\(\\mathbf{K}^\\top\\mathbf{y}\\) does not depend on \\(\\boldsymbol{\\beta}\\). Its distribution is:</p>
                \\[
                    \\mathbf{K}^\\top\\mathbf{y} \\sim N(\\mathbf{0},\\; \\mathbf{K}^\\top \\mathbf{V} \\mathbf{K})
                \\]

                <div class="env-block theorem">
                    <div class="env-title">Theorem 11.2 (REML Log-Likelihood Derivation)</div>
                    <div class="env-body">
                        <p>The log-likelihood of the error contrasts \\(\\mathbf{w} = \\mathbf{K}^\\top\\mathbf{y}\\) is:</p>
                        \\[
                            \\ell(\\boldsymbol{\\theta}; \\mathbf{w}) = -\\frac{1}{2}\\left[(n-p)\\log(2\\pi) + \\log|\\mathbf{K}^\\top\\mathbf{V}\\mathbf{K}| + \\mathbf{w}^\\top(\\mathbf{K}^\\top\\mathbf{V}\\mathbf{K})^{-1}\\mathbf{w}\\right]
                        \\]
                        <p>This can be shown to equal (up to a constant not depending on \\(\\boldsymbol{\\theta}\\)):</p>
                        \\[
                            \\ell_{\\text{REML}}(\\boldsymbol{\\theta}) = -\\frac{1}{2}\\left[\\log|\\mathbf{V}| + \\log|\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X}| + \\mathbf{r}^\\top\\mathbf{V}^{-1}\\mathbf{r}\\right]
                        \\]
                        <p>where \\(\\mathbf{r} = \\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}}(\\boldsymbol{\\theta})\\) and \\(\\hat{\\boldsymbol{\\beta}}(\\boldsymbol{\\theta}) = (\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{y}\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p><strong>Step 1.</strong> Using the matrix determinant identity for \\(\\mathbf{K}^\\top\\mathbf{V}\\mathbf{K}\\): by the generalized matrix determinant lemma and properties of \\(\\mathbf{K}\\),</p>
                        \\[
                            |\\mathbf{K}^\\top\\mathbf{V}\\mathbf{K}| = |\\mathbf{V}| \\cdot |\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X}| \\cdot |\\mathbf{K}^\\top\\mathbf{K}|^{-1} \\cdot c
                        \\]
                        <p>where \\(c\\) is a constant not depending on \\(\\boldsymbol{\\theta}\\). Taking logs, the \\(\\log|\\mathbf{K}^\\top\\mathbf{K}|\\) term is absorbed into the constant.</p>

                        <p><strong>Step 2.</strong> For the quadratic form, write \\(\\mathbf{K}(\\mathbf{K}^\\top\\mathbf{V}\\mathbf{K})^{-1}\\mathbf{K}^\\top = \\mathbf{V}^{-1} - \\mathbf{V}^{-1}\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{V}^{-1}\\). Then:</p>
                        \\[
                            \\mathbf{w}^\\top(\\mathbf{K}^\\top\\mathbf{V}\\mathbf{K})^{-1}\\mathbf{w} = \\mathbf{y}^\\top\\left[\\mathbf{V}^{-1} - \\mathbf{V}^{-1}\\mathbf{X}(\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X})^{-1}\\mathbf{X}^\\top\\mathbf{V}^{-1}\\right]\\mathbf{y}
                        \\]
                        <p>which simplifies to \\((\\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}})^\\top\\mathbf{V}^{-1}(\\mathbf{y} - \\mathbf{X}\\hat{\\boldsymbol{\\beta}})\\).</p>

                        <p><strong>Step 3.</strong> Combining the determinant and quadratic form terms yields the REML log-likelihood. The result is independent of the particular choice of \\(\\mathbf{K}\\), since all valid choices span the same null space.</p>
                    </div>
                    <div class="qed">&#8718;</div>
                </div>

                <h3>Relationship Between ML and REML</h3>

                <div class="env-block proposition">
                    <div class="env-title">Proposition 11.1 (ML-REML Connection)</div>
                    <div class="env-body">
                        <p>The REML log-likelihood and ML profiled log-likelihood are related by:</p>
                        \\[
                            \\ell_{\\text{REML}}(\\boldsymbol{\\theta}) = \\ell_{\\text{ML,prof}}(\\boldsymbol{\\theta}) - \\frac{1}{2}\\log|\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X}| + C
                        \\]
                        <p>where \\(C\\) is a constant. The additional term \\(-\\frac{1}{2}\\log|\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X}|\\) penalizes the profiled likelihood for the uncertainty in estimating \\(\\boldsymbol{\\beta}\\). This is a Bayesian marginal likelihood with a flat prior on \\(\\boldsymbol{\\beta}\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 11.1 (Bayesian Interpretation)</div>
                    <div class="env-body">
                        <p>REML can be derived as the marginal likelihood obtained by integrating \\(\\boldsymbol{\\beta}\\) out under a flat (improper) prior \\(p(\\boldsymbol{\\beta}) \\propto 1\\):</p>
                        \\[
                            p_{\\text{REML}}(\\mathbf{y} \\mid \\boldsymbol{\\theta}) = \\int p(\\mathbf{y} \\mid \\boldsymbol{\\beta}, \\boldsymbol{\\theta})\\, d\\boldsymbol{\\beta}
                        \\]
                        <p>The Laplace approximation to this integral yields exactly the REML log-likelihood. In information-geometric terms, REML performs an m-projection of the full model onto the submanifold parameterized by \\(\\boldsymbol{\\theta}\\) alone, integrating over the nuisance directions corresponding to \\(\\boldsymbol{\\beta}\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 11.2 (Simple Linear Regression)</div>
                    <div class="env-body">
                        <p>For the ordinary regression \\(y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\) with \\(\\varepsilon_i \\sim N(0, \\sigma^2)\\) and no random effects (\\(\\mathbf{V} = \\sigma^2 \\mathbf{I}\\)):</p>
                        \\[
                            \\hat{\\sigma}^2_{\\text{ML}} = \\frac{\\text{RSS}}{n}, \\quad
                            \\hat{\\sigma}^2_{\\text{REML}} = \\frac{\\text{RSS}}{n - 2}
                        \\]
                        <p>The REML estimate is the familiar unbiased estimator \\(s^2\\), and the correction factor is \\(\\frac{1}{2}\\log|\\mathbf{X}^\\top\\mathbf{X}/\\sigma^2| = \\log(\\sigma^{-2}) + \\frac{1}{2}\\log|\\mathbf{X}^\\top\\mathbf{X}|\\), which is exactly the Jacobian of the transformation from the full parameter space to the error contrast space.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that if \\(\\mathbf{X} = \\mathbf{1}_n\\) (intercept-only model), then the REML estimator of \\(\\sigma^2\\) reduces to the sample variance \\(s^2 = \\frac{1}{n-1}\\sum_{i=1}^n(y_i - \\bar{y})^2\\).',
                    hint: 'With \\(\\mathbf{X} = \\mathbf{1}_n\\) and \\(\\mathbf{V} = \\sigma^2 \\mathbf{I}\\), compute \\(\\hat{\\boldsymbol{\\beta}}\\) and the quadratic form in the REML likelihood. Set the derivative to zero.',
                    solution: 'With \\(\\mathbf{X} = \\mathbf{1}_n\\) and \\(\\mathbf{V} = \\sigma^2 \\mathbf{I}\\), we have \\(\\hat{\\beta} = \\bar{y}\\) and \\(\\mathbf{r} = \\mathbf{y} - \\bar{y}\\mathbf{1}_n\\). The REML log-likelihood (ignoring constants) is \\(-\\frac{n-1}{2}\\log(\\sigma^2) - \\frac{1}{2\\sigma^2}\\sum(y_i - \\bar{y})^2\\). Here the determinant term \\(\\log|\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X}| = \\log(n/\\sigma^2)\\), which contributes \\(-\\log(\\sigma^2)/2\\) to make the effective coefficient \\(-(n-1)/2\\) rather than \\(-n/2\\). Differentiating with respect to \\(\\sigma^2\\) and setting to zero: \\(-\\frac{n-1}{2\\sigma^2} + \\frac{\\sum(y_i-\\bar{y})^2}{2\\sigma^4} = 0\\), giving \\(\\hat{\\sigma}^2_{\\text{REML}} = \\frac{\\sum(y_i - \\bar{y})^2}{n-1} = s^2\\).'
                },
                {
                    question: 'Explain why the REML log-likelihood does not depend on the choice of the contrast matrix \\(\\mathbf{K}\\), provided \\(\\mathbf{X}^\\top\\mathbf{K} = \\mathbf{0}\\) and \\(\\operatorname{rank}(\\mathbf{K}) = n - p\\).',
                    hint: 'Consider two different valid choices \\(\\mathbf{K}_1\\) and \\(\\mathbf{K}_2\\). How are they related? What happens to the likelihood under this transformation?',
                    solution: 'If \\(\\mathbf{K}_1\\) and \\(\\mathbf{K}_2\\) both have \\(n - p\\) columns spanning the null space of \\(\\mathbf{X}^\\top\\), then there exists an invertible \\((n-p) \\times (n-p)\\) matrix \\(\\mathbf{A}\\) such that \\(\\mathbf{K}_2 = \\mathbf{K}_1\\mathbf{A}\\). Then \\(\\mathbf{K}_2^\\top\\mathbf{y} = \\mathbf{A}^\\top\\mathbf{K}_1^\\top\\mathbf{y}\\), and the log-likelihood of \\(\\mathbf{K}_2^\\top\\mathbf{y}\\) differs from that of \\(\\mathbf{K}_1^\\top\\mathbf{y}\\) only by the constant \\(\\log|\\mathbf{A}^\\top\\mathbf{A}|/2\\), which does not depend on \\(\\boldsymbol{\\theta}\\). Specifically, \\(|\\mathbf{K}_2^\\top\\mathbf{V}\\mathbf{K}_2| = |\\mathbf{A}|^2 \\cdot |\\mathbf{K}_1^\\top\\mathbf{V}\\mathbf{K}_1|\\), and the quadratic form transforms as \\(\\mathbf{y}^\\top\\mathbf{K}_2(\\mathbf{K}_2^\\top\\mathbf{V}\\mathbf{K}_2)^{-1}\\mathbf{K}_2^\\top\\mathbf{y} = \\mathbf{y}^\\top\\mathbf{K}_1(\\mathbf{K}_1^\\top\\mathbf{V}\\mathbf{K}_1)^{-1}\\mathbf{K}_1^\\top\\mathbf{y}\\). Therefore the REML score equations (and hence estimates) are identical for any valid \\(\\mathbf{K}\\).'
                }
            ]
        },

        // ======= SECTION 3 =======
        {
            id: 'ch11-sec03',
            title: 'Likelihood Ratio Tests for Variance Components',
            content: `
                <h2>Likelihood Ratio Tests for Variance Components</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Testing at the Boundary</div>
                    <div class="env-body">
                        <p>Testing whether a variance component is zero (e.g., \\(H_0: \\sigma^2_b = 0\\)) is a classical problem with a twist: under the null hypothesis, the parameter lies on the boundary of the parameter space, since variances cannot be negative. This boundary issue invalidates the standard chi-squared asymptotic distribution of the likelihood ratio test (LRT). Instead, the null distribution is a mixture of chi-squared distributions, called the chi-bar-squared distribution.</p>
                    </div>
                </div>

                <h3>The Standard LRT Setup</h3>

                <p>Consider two nested models: a reduced model \\(M_0\\) (e.g., no random effects) and a full model \\(M_1\\) (e.g., with a random intercept). The likelihood ratio test statistic is:</p>
                \\[
                    \\Lambda = -2\\left[\\ell_0(\\hat{\\boldsymbol{\\theta}}_0) - \\ell_1(\\hat{\\boldsymbol{\\theta}}_1)\\right]
                \\]
                <p>where \\(\\ell_0\\) and \\(\\ell_1\\) are the maximized (restricted or full) log-likelihoods under the two models. Under standard regularity conditions (parameters in the interior of the parameter space), \\(\\Lambda \\xrightarrow{d} \\chi^2_q\\) where \\(q\\) is the difference in the number of parameters.</p>

                <div class="env-block warning">
                    <div class="env-title">Warning: Boundary Issues</div>
                    <div class="env-body">
                        <p>When testing \\(H_0: \\sigma^2_b = 0\\), the null value sits on the boundary of \\([0, \\infty)\\). The standard chi-squared theory of Wilks (1938) assumes the true parameter is in the <em>interior</em> of the parameter space. At the boundary, the asymptotic null distribution changes.</p>
                    </div>
                </div>

                <h3>The Chi-Bar-Squared Distribution</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 11.3 (Self and Liang, 1987; Stram and Lee, 1994)</div>
                    <div class="env-body">
                        <p>For testing \\(H_0: \\sigma^2_b = 0\\) versus \\(H_1: \\sigma^2_b > 0\\) in a random intercept model (single variance component on the boundary), the LRT statistic under \\(H_0\\) has the asymptotic distribution:</p>
                        \\[
                            \\Lambda \\xrightarrow{d} \\frac{1}{2}\\chi^2_0 + \\frac{1}{2}\\chi^2_1
                        \\]
                        <p>where \\(\\chi^2_0\\) is a point mass at 0 (i.e., \\(P(\\chi^2_0 = 0) = 1\\)). This is written as \\(\\bar{\\chi}^2_{0:1}\\). Practically, the p-value from the standard \\(\\chi^2_1\\) test should be halved.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof Sketch</div>
                    <div class="env-body">
                        <p>Under \\(H_0\\), the MLE \\(\\hat{\\sigma}^2_b\\) is constrained to \\(\\hat{\\sigma}^2_b \\geq 0\\). When the unconstrained maximizer would yield a negative value, the constrained estimate is truncated to 0, and the LRT statistic equals 0. This happens with probability \\(1/2\\) (by symmetry of the score at the boundary). When the unconstrained maximizer is positive, the LRT behaves like a standard \\(\\chi^2_1\\). Hence the 50-50 mixture.</p>
                    </div>
                    <div class="qed">&#8718;</div>
                </div>

                <h3>Multiple Variance Components</h3>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 11.4 (General Chi-Bar-Squared)</div>
                    <div class="env-body">
                        <p>When testing \\(q\\) variance components simultaneously at the boundary (e.g., \\(H_0: \\sigma^2_1 = \\sigma^2_2 = 0\\) with independent random effects), the null distribution is:</p>
                        \\[
                            \\Lambda \\xrightarrow{d} \\sum_{k=0}^{q} w_k \\chi^2_k
                        \\]
                        <p>where the weights \\(w_k\\) are the probabilities of the constrained MLE having exactly \\(k\\) components strictly positive. For independent variance components with \\(q = 2\\):</p>
                        \\[
                            w_0 = \\frac{1}{4}, \\quad w_1 = \\frac{1}{2}, \\quad w_2 = \\frac{1}{4}
                        \\]
                        <p>For correlated random effects (e.g., random intercept and slope with covariance), the weights depend on the correlation structure of the Fisher information matrix and are generally harder to compute.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 11.2 (Conservative Approach)</div>
                    <div class="env-body">
                        <p>In practice, when the exact chi-bar-squared weights are difficult to compute, a conservative approach is to use the p-value from \\(\\chi^2_q\\) (the standard test). This is conservative because \\(P(\\bar{\\chi}^2 > c) \\leq P(\\chi^2_q > c)\\) for all \\(c > 0\\). Another common approach is to halve the p-value from \\(\\chi^2_q\\) as a rough correction, though this is only exact for \\(q = 1\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 11.3 (Testing Random Intercept)</div>
                    <div class="env-body">
                        <p>A study of student test scores nested within 30 classrooms fits two models: (1) a fixed-effects-only model with log-likelihood \\(\\ell_0 = -1245.3\\), and (2) a random intercept model with log-likelihood \\(\\ell_1 = -1238.7\\). The LRT statistic is \\(\\Lambda = 2(1245.3 - 1238.7) = 13.2\\). Under the chi-bar-squared \\(\\frac{1}{2}\\chi^2_0 + \\frac{1}{2}\\chi^2_1\\), the p-value is \\(\\frac{1}{2}P(\\chi^2_1 > 13.2) = \\frac{1}{2}(0.00028) = 0.00014\\), providing strong evidence for classroom-level variation.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch11-chibar-distribution"></div>
            `,
            visualizations: [
                {
                    id: 'ch11-chibar-distribution',
                    title: 'Chi-Bar-Squared Distribution for Boundary Testing',
                    description: 'The chi-bar-squared distribution is a mixture of chi-squared distributions that arises when testing variance components at the boundary. The slider controls the number of components being tested. The shaded area shows the rejection region at the chosen significance level.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 40, originX: 60, originY: 340
                        });

                        var qParam = 1;
                        var alpha = 0.05;

                        function chiBarPDF(x, q) {
                            if (x <= 0) return 0;
                            if (q === 1) {
                                return 0.5 * VizEngine.chiSquaredPDF(x, 1);
                            } else if (q === 2) {
                                return 0.25 * VizEngine.chiSquaredPDF(x, 1) + 0.25 * VizEngine.chiSquaredPDF(x, 2);
                            } else if (q === 3) {
                                return 0.125 * VizEngine.chiSquaredPDF(x, 1) + 0.375 * VizEngine.chiSquaredPDF(x, 2) + 0.125 * VizEngine.chiSquaredPDF(x, 3);
                            }
                            var pdf = 0;
                            for (var k = 1; k <= q; k++) {
                                var wk = VizEngine.binomialPMF(k, q, 0.5);
                                pdf += wk * VizEngine.chiSquaredPDF(x, k);
                            }
                            return pdf;
                        }

                        function chiBarCritical(q, alpha) {
                            var lo = 0, hi = 30;
                            for (var iter = 0; iter < 60; iter++) {
                                var mid = (lo + hi) / 2;
                                var pval = 0;
                                if (q === 1) {
                                    pval = 0.5 * (1 - VizEngine.normalCDF(Math.sqrt(mid)));
                                    pval += 0.5 * (1 - VizEngine.normalCDF(Math.sqrt(mid)));
                                    var z = Math.sqrt(mid);
                                    pval = 0.5 * 2 * (1 - VizEngine.normalCDF(z));
                                } else {
                                    var dx = 0.01;
                                    pval = 0;
                                    for (var x = mid; x < 50; x += dx) {
                                        pval += chiBarPDF(x, q) * dx;
                                    }
                                }
                                if (pval > alpha) lo = mid;
                                else hi = mid;
                            }
                            return (lo + hi) / 2;
                        }

                        function draw() {
                            viz.clear();

                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, 340);
                            ctx.lineTo(540, 340);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(60, 340);
                            ctx.lineTo(60, 30);
                            ctx.stroke();

                            var xMax = 12;
                            var yMax = 0.5;

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = 0; x <= xMax; x += 2) {
                                var px = 60 + (x / xMax) * 480;
                                ctx.fillText(x, px, 345);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var y = 0; y <= yMax; y += 0.1) {
                                var py = 340 - (y / yMax) * 310;
                                ctx.fillText(y.toFixed(1), 54, py);
                            }

                            var crit = chiBarCritical(qParam, alpha);

                            var toPixelX = function(x) { return 60 + (x / xMax) * 480; };
                            var toPixelY = function(y) { return 340 - (y / yMax) * 310; };

                            ctx.fillStyle = viz.colors.red + '44';
                            ctx.beginPath();
                            ctx.moveTo(toPixelX(crit), 340);
                            var step = 0.02;
                            for (var x = crit; x <= xMax; x += step) {
                                var y = chiBarPDF(x, qParam);
                                ctx.lineTo(toPixelX(x), toPixelY(Math.min(y, yMax)));
                            }
                            ctx.lineTo(toPixelX(xMax), 340);
                            ctx.closePath();
                            ctx.fill();

                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            var started = false;
                            for (var x = 0.01; x <= xMax; x += step) {
                                var y = chiBarPDF(x, qParam);
                                if (y > yMax) y = yMax;
                                if (!started) { ctx.moveTo(toPixelX(x), toPixelY(y)); started = true; }
                                else ctx.lineTo(toPixelX(x), toPixelY(y));
                            }
                            ctx.stroke();

                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            for (var x = 0.01; x <= xMax; x += step) {
                                var y = VizEngine.chiSquaredPDF(x, qParam);
                                if (y > yMax) y = yMax;
                                if (x < 0.02 + step) ctx.moveTo(toPixelX(x), toPixelY(y));
                                else ctx.lineTo(toPixelX(x), toPixelY(y));
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(toPixelX(crit), 340);
                            ctx.lineTo(toPixelX(crit), 40);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            if (qParam === 1) {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath();
                                ctx.arc(toPixelX(0), 340, 6, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('P(LRT=0) = 0.5', toPixelX(0) + 10, 340 - 15, viz.colors.yellow, 11, 'left');
                            }

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(320, 50, 12, 12);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Chi-bar-squared', 338, 61);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(320, 70, 12, 12);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('Standard chi-sq(' + qParam + ')', 338, 81);

                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(320, 90, 12, 12);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('Critical value = ' + crit.toFixed(2), 338, 101);

                            viz.screenText('LRT statistic', 300, 385, viz.colors.white, 13, 'center');
                            ctx.save();
                            ctx.translate(18, 185);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Density', 0, 0);
                            ctx.restore();

                            viz.screenText('q = ' + qParam + ' components tested, alpha = ' + alpha.toFixed(2), 300, 18, viz.colors.yellow, 13, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Components (q)', 1, 4, qParam, 1, function(val) {
                            qParam = Math.round(val);
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Significance level', 0.01, 0.10, alpha, 0.01, function(val) {
                            alpha = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A random intercept model yields a log-likelihood of \\(-482.1\\) and the corresponding fixed-effects-only model has log-likelihood \\(-485.9\\). Compute the LRT statistic and the correct p-value using the chi-bar-squared distribution. What would be the (incorrect) p-value using the naive \\(\\chi^2_1\\) approximation?',
                    hint: 'For a single variance component on the boundary, the null distribution is \\(\\frac{1}{2}\\chi^2_0 + \\frac{1}{2}\\chi^2_1\\). The p-value is half the standard \\(\\chi^2_1\\) p-value.',
                    solution: 'The LRT statistic is \\(\\Lambda = -2(-485.9 - (-482.1)) = -2(-3.8) = 7.6\\). Under the naive \\(\\chi^2_1\\), \\(P(\\chi^2_1 > 7.6) \\approx 0.0058\\). The correct p-value using \\(\\frac{1}{2}\\chi^2_0 + \\frac{1}{2}\\chi^2_1\\) is \\(\\frac{1}{2}P(\\chi^2_1 > 7.6) \\approx 0.0029\\). In this case, both give significant results at \\(\\alpha = 0.05\\), but the chi-bar-squared p-value is half the naive one. The chi-bar-squared correction makes the test more powerful (smaller p-value), not more conservative, because we are using the correct (smaller) null distribution.'
                },
                {
                    question: 'Why does the 50-50 mixture arise in the single variance component case? Provide a geometric argument based on the constrained parameter space.',
                    hint: 'Think about the score (gradient of the log-likelihood) at \\(\\sigma^2_b = 0\\). What is the probability that the score points "outward" versus "inward"?',
                    solution: 'At \\(\\sigma^2_b = 0\\) (the boundary), the unconstrained ML estimate can be either positive or negative. By the asymptotic normality of the score at the true parameter value, the gradient \\(\\partial \\ell / \\partial \\sigma^2_b\\) evaluated at \\(\\sigma^2_b = 0\\) has a symmetric distribution centered at zero (since the score has mean zero at the truth). When the score is negative, the unconstrained maximizer would be negative; the constrained estimate is truncated to 0, and the LRT statistic equals 0. When the score is positive, the constrained estimate is positive and the LRT behaves like a standard \\(\\chi^2_1\\). By symmetry of the score distribution, each case occurs with probability 1/2. Geometrically, the parameter space is the half-line \\([0, \\infty)\\), and the null is the endpoint. The "cone" of feasible directions at the boundary is a half-space, and the probability of the unconstrained estimate falling in each half is 1/2 by the symmetry of the normal distribution of the MLE.'
                }
            ]
        },

        // ======= SECTION 4 =======
        {
            id: 'ch11-sec04',
            title: 'Information Criteria for Mixed Models',
            content: `
                <h2>Information Criteria for Mixed Models</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Balancing Fit and Complexity</div>
                    <div class="env-body">
                        <p>When likelihood ratio tests are difficult to use (boundary problems, non-nested models), information criteria offer an alternative framework for model comparison. These criteria balance goodness of fit (measured by the log-likelihood) against model complexity (measured by the number of parameters). However, in mixed models, counting "parameters" is not straightforward, since variance components and random effects blur the line between data and parameters.</p>
                    </div>
                </div>

                <h3>AIC and BIC for Mixed Models</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.3 (AIC for Mixed Models)</div>
                    <div class="env-body">
                        <p>The Akaike Information Criterion for a mixed model is:</p>
                        \\[
                            \\text{AIC} = -2\\ell(\\hat{\\boldsymbol{\\theta}}) + 2k
                        \\]
                        <p>where \\(\\ell\\) is the maximized log-likelihood (ML, not REML) and \\(k\\) is the total number of estimated parameters (fixed effects + variance-covariance parameters). AIC estimates the expected Kullback-Leibler divergence between the fitted model and the true data-generating process, up to a constant.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.4 (BIC for Mixed Models)</div>
                    <div class="env-body">
                        <p>The Bayesian Information Criterion is:</p>
                        \\[
                            \\text{BIC} = -2\\ell(\\hat{\\boldsymbol{\\theta}}) + k \\log(n)
                        \\]
                        <p>where \\(n\\) is the sample size. BIC penalizes complexity more heavily than AIC when \\(n \\geq 8\\) (since \\(\\log(8) \\approx 2\\)). BIC is consistent for model selection (selects the true model with probability 1 as \\(n \\to \\infty\\)), while AIC tends to select overparameterized models but has better predictive performance in finite samples.</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Which Likelihood? Which \\(n\\)?</div>
                    <div class="env-body">
                        <p>Two critical ambiguities arise in mixed models:</p>
                        <ul>
                            <li><strong>ML vs REML:</strong> AIC and BIC should be computed using the ML log-likelihood when comparing models with different fixed effects. REML-based criteria can only compare models with the same fixed effects (different random structures).</li>
                            <li><strong>Sample size \\(n\\):</strong> For BIC, should \\(n\\) be the number of observations or the number of groups? For fixed effects, the effective sample size for information accumulation may be closer to the number of groups \\(J\\) than the total \\(N\\). This ambiguity can change the preferred model. Some authors suggest \\(n = J\\) for group-level parameters and \\(n = N\\) for observation-level parameters.</li>
                        </ul>
                    </div>
                </div>

                <h3>Conditional AIC</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.5 (Conditional AIC, Vaida and Blanchard 2005)</div>
                    <div class="env-body">
                        <p>When the goal is prediction of new observations from the <em>same</em> clusters (conditional prediction), the conditional AIC uses the conditional log-likelihood:</p>
                        \\[
                            \\text{cAIC} = -2\\ell_c(\\hat{\\boldsymbol{\\beta}}, \\hat{\\mathbf{b}}) + 2p_{\\text{eff}}
                        \\]
                        <p>where \\(\\ell_c\\) is the log-likelihood conditional on the estimated random effects \\(\\hat{\\mathbf{b}}\\), and \\(p_{\\text{eff}}\\) is the effective number of parameters. In a linear mixed model:</p>
                        \\[
                            p_{\\text{eff}} = \\operatorname{tr}\\left(\\hat{\\mathbf{H}}\\right)
                        \\]
                        <p>where \\(\\hat{\\mathbf{H}}\\) is the hat matrix from the mixed model, which accounts for both fixed and random effects. This \\(p_{\\text{eff}}\\) typically satisfies \\(p < p_{\\text{eff}} < p + q\\) where \\(p\\) is the number of fixed effects and \\(q\\) the number of random effects.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 11.3 (Marginal vs Conditional Focus)</div>
                    <div class="env-body">
                        <p>The choice between marginal AIC (standard AIC using marginal log-likelihood) and conditional AIC depends on the inferential goal:</p>
                        <ul>
                            <li><strong>Marginal AIC:</strong> appropriate for population-average inference and prediction for new clusters.</li>
                            <li><strong>Conditional AIC:</strong> appropriate for subject-specific inference and prediction within existing clusters.</li>
                        </ul>
                        <p>These two criteria can prefer different models, reflecting the fundamental distinction between population-average and subject-specific perspectives in mixed models.</p>
                    </div>
                </div>

                <h3>Counting Parameters in Variance Structures</h3>

                <p>For a random effects covariance matrix \\(\\mathbf{G}\\) of dimension \\(q \\times q\\), the number of free parameters in an unstructured covariance is \\(q(q+1)/2\\). For example:</p>
                <ul>
                    <li>Random intercept only: 1 parameter (\\(\\sigma^2_b\\))</li>
                    <li>Random intercept + slope (unstructured): 3 parameters (\\(\\sigma^2_{b_0}, \\sigma^2_{b_1}, \\sigma_{b_0 b_1}\\))</li>
                    <li>Random intercept + slope (diagonal): 2 parameters</li>
                    <li>Plus \\(\\sigma^2\\) for the residual variance (1 parameter)</li>
                </ul>
                <p>Getting the parameter count right is essential for valid information criteria comparisons.</p>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Three nested models are fit to longitudinal data on \\(N = 500\\) patients in \\(J = 50\\) clinics. The ML log-likelihoods and parameter counts are: Model A (fixed only): \\(\\ell = -1820, k = 5\\); Model B (random intercept): \\(\\ell = -1790, k = 6\\); Model C (random intercept + slope): \\(\\ell = -1782, k = 9\\). Compute AIC and BIC (with \\(n = N\\)) for each model and determine the preferred model under each criterion.',
                    hint: 'Use \\(\\text{AIC} = -2\\ell + 2k\\) and \\(\\text{BIC} = -2\\ell + k\\log(n)\\) with \\(n = 500\\).',
                    solution: 'For Model A: AIC = \\(-2(-1820) + 2(5) = 3650\\), BIC = \\(3640 + 5\\log(500) = 3640 + 31.07 = 3671.1\\). For Model B: AIC = \\(-2(-1790) + 2(6) = 3592\\), BIC = \\(3580 + 6(6.215) = 3617.3\\). For Model C: AIC = \\(-2(-1782) + 2(9) = 3582\\), BIC = \\(3564 + 9(6.215) = 3619.9\\). Under AIC, Model C is preferred (3582 is smallest). Under BIC, Model B is preferred (3617.3 < 3619.9). This illustrates BIC\'s stronger penalty: the 3 extra parameters in Model C (covariance terms for the random slope) do not sufficiently improve the log-likelihood to justify their cost under BIC\'s \\(\\log(500) \\approx 6.2\\) penalty per parameter.'
                },
                {
                    question: 'Explain why using REML-based AIC to compare a model with a linear time trend versus a quadratic time trend (same random effects) is inappropriate. What should be done instead?',
                    hint: 'What changes between the two models? What does the REML likelihood depend on?',
                    solution: 'The two models differ in their fixed effects structure (linear vs quadratic trend), meaning the design matrix \\(\\mathbf{X}\\) differs. The REML likelihood is based on the error contrasts \\(\\mathbf{K}^\\top\\mathbf{y}\\), where \\(\\mathbf{K}\\) spans the null space of \\(\\mathbf{X}^\\top\\). Since \\(\\mathbf{X}\\) changes, the two REML likelihoods are based on different transformations of the data and cannot be compared on the same scale. AIC (or BIC) computed from REML likelihoods is only valid for comparing models with identical fixed effects but different random effects structures. To compare models with different fixed effects, one must refit both models using ML (not REML) and compute AIC/BIC from the ML log-likelihoods. After selecting the fixed effects via ML-based criteria, one may then refit the chosen model using REML for better variance component estimation.'
                }
            ]
        },

        // ======= SECTION 5 =======
        {
            id: 'ch11-sec05',
            title: 'Parametric Bootstrap for Variance Testing',
            content: `
                <h2>Parametric Bootstrap for Variance Testing</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: Simulating the Null Distribution</div>
                    <div class="env-body">
                        <p>When the asymptotic null distribution of the LRT is complicated (mixtures of chi-squared, unknown weights for correlated variance components), the parametric bootstrap provides an exact finite-sample alternative. The idea is simple: simulate many datasets from the null model, compute the LRT for each, and compare the observed statistic to this simulated reference distribution.</p>
                    </div>
                </div>

                <h3>The Parametric Bootstrap Algorithm</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.6 (Parametric Bootstrap LRT)</div>
                    <div class="env-body">
                        <p>Given observed data \\(\\mathbf{y}\\) and two nested models \\(M_0 \\subset M_1\\):</p>
                        <ol>
                            <li>Fit both models to the observed data. Compute \\(\\Lambda_{\\text{obs}} = -2(\\ell_0 - \\ell_1)\\).</li>
                            <li>Fit the null model \\(M_0\\) and obtain parameter estimates \\(\\hat{\\boldsymbol{\\theta}}_0\\).</li>
                            <li>For \\(b = 1, \\ldots, B\\):
                                <ul>
                                    <li>Simulate \\(\\mathbf{y}^{(b)} \\sim M_0(\\hat{\\boldsymbol{\\theta}}_0)\\) from the fitted null model.</li>
                                    <li>Fit both \\(M_0\\) and \\(M_1\\) to \\(\\mathbf{y}^{(b)}\\).</li>
                                    <li>Compute \\(\\Lambda^{(b)} = -2(\\ell_0^{(b)} - \\ell_1^{(b)})\\).</li>
                                </ul>
                            </li>
                            <li>The bootstrap p-value is: \\(p = \\frac{\\#\\{\\Lambda^{(b)} \\geq \\Lambda_{\\text{obs}}\\} + 1}{B + 1}\\).</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 11.5 (Validity of the Parametric Bootstrap)</div>
                    <div class="env-body">
                        <p>Under regularity conditions, the parametric bootstrap LRT has the following properties:</p>
                        <ul>
                            <li>The bootstrap p-value is asymptotically uniformly distributed under \\(H_0\\), ensuring correct size.</li>
                            <li>The bootstrap automatically adapts to boundary issues, non-standard null distributions, and small-sample effects.</li>
                            <li>As \\(B \\to \\infty\\), the bootstrap distribution converges to the true null distribution of \\(\\Lambda\\).</li>
                        </ul>
                        <p>Monte Carlo error from finite \\(B\\) can be quantified: for \\(B = 999\\) and a true significance level of 0.05, the Monte Carlo standard error of the p-value is approximately \\(\\sqrt{0.05 \\cdot 0.95/1000} \\approx 0.007\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 11.4 (Computational Cost)</div>
                    <div class="env-body">
                        <p>The main disadvantage of the parametric bootstrap is computational cost: \\(B\\) bootstrap samples each require fitting two mixed models. With \\(B = 1000\\) and models that take 1 second to fit, this is roughly 30 minutes. Strategies to reduce cost include:</p>
                        <ul>
                            <li>Starting each optimization from the observed estimates (warm starts).</li>
                            <li>Using a sequential testing procedure: start with small \\(B\\) and increase only if the p-value is near the threshold.</li>
                            <li>Parallel computing across bootstrap replicates.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 11.4 (Bootstrap Test for Random Slope)</div>
                    <div class="env-body">
                        <p>Consider testing whether adding a random slope for time improves a random-intercept model of longitudinal blood pressure data. The observed LRT statistic is \\(\\Lambda_{\\text{obs}} = 5.2\\). Here we are adding 2 parameters (variance of slope and intercept-slope covariance), and the null involves parameters on the boundary (the covariance matrix must remain positive semi-definite). The asymptotic distribution is complicated. A bootstrap with \\(B = 999\\) yields 23 bootstrap statistics exceeding 5.2, giving \\(p = 24/1000 = 0.024\\). This provides a reliable p-value without requiring the chi-bar-squared distribution.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="ch11-bootstrap-lrt"></div>
            `,
            visualizations: [
                {
                    id: 'ch11-bootstrap-lrt',
                    title: 'Bootstrap Distribution of LRT Statistic',
                    description: 'This visualization simulates the parametric bootstrap procedure for testing a variance component. Press "Run Bootstrap" to generate bootstrap samples under the null hypothesis and observe the distribution of LRT statistics. The red dashed line shows the observed test statistic.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 40, originX: 60, originY: 340
                        });

                        var nGroups = 10;
                        var groupSize = 8;
                        var trueResidVar = 4.0;
                        var observedLRT = 4.5;
                        var bootstrapStats = [];

                        function simulateBootstrap() {
                            bootstrapStats = [];
                            var N = nGroups * groupSize;
                            for (var b = 0; b < 200; b++) {
                                var data = [];
                                var groups = [];
                                for (var j = 0; j < nGroups; j++) {
                                    for (var i = 0; i < groupSize; i++) {
                                        data.push(VizEngine.randomNormal(0, Math.sqrt(trueResidVar)));
                                        groups.push(j);
                                    }
                                }
                                var grandMean = VizEngine.mean(data);
                                var sst = 0;
                                for (var i = 0; i < N; i++) {
                                    sst += (data[i] - grandMean) * (data[i] - grandMean);
                                }
                                var sse = 0;
                                var ssb = 0;
                                for (var j = 0; j < nGroups; j++) {
                                    var gData = [];
                                    for (var i = 0; i < N; i++) {
                                        if (groups[i] === j) gData.push(data[i]);
                                    }
                                    var gMean = VizEngine.mean(gData);
                                    ssb += groupSize * (gMean - grandMean) * (gMean - grandMean);
                                    for (var i = 0; i < gData.length; i++) {
                                        sse += (gData[i] - gMean) * (gData[i] - gMean);
                                    }
                                }
                                var sigmaHat0 = sst / N;
                                var sigmaHatE = sse / N;
                                var sigmaHatB = Math.max(0, (ssb / N - sigmaHatE) / groupSize);
                                var logL0 = -N / 2 * Math.log(2 * Math.PI) - N / 2 * Math.log(sigmaHat0) - N / 2;
                                var logL1;
                                if (sigmaHatB > 0) {
                                    var vi = sigmaHatB + sigmaHatE / groupSize;
                                    logL1 = 0;
                                    for (var j = 0; j < nGroups; j++) {
                                        var gData = [];
                                        for (var i = 0; i < N; i++) {
                                            if (groups[i] === j) gData.push(data[i]);
                                        }
                                        var gMean = VizEngine.mean(gData);
                                        logL1 += -groupSize / 2 * Math.log(2 * Math.PI * sigmaHatE)
                                                 - 1 / (2 * sigmaHatE) * gData.reduce(function(s, x) { return s + (x - gMean) * (x - gMean); }, 0);
                                        logL1 += -0.5 * Math.log(2 * Math.PI * (sigmaHatB + sigmaHatE / groupSize))
                                                 - (gMean - grandMean) * (gMean - grandMean) / (2 * (sigmaHatB + sigmaHatE / groupSize));
                                    }
                                    logL1 = -N / 2 * Math.log(2 * Math.PI) - (N - nGroups) / 2 * Math.log(sigmaHatE)
                                            - nGroups / 2 * Math.log(sigmaHatE + groupSize * sigmaHatB)
                                            - sse / (2 * sigmaHatE)
                                            - ssb / (2 * (sigmaHatE + groupSize * sigmaHatB));
                                } else {
                                    logL1 = logL0;
                                }
                                var lrt = Math.max(0, -2 * (logL0 - logL1));
                                bootstrapStats.push(lrt);
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(60, 340);
                            ctx.lineTo(540, 340);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(60, 340);
                            ctx.lineTo(60, 30);
                            ctx.stroke();

                            if (bootstrapStats.length === 0) {
                                viz.screenText('Press "Run Bootstrap" to simulate', 300, 180, viz.colors.text, 14, 'center');
                                viz.screenText('the null distribution of the LRT statistic', 300, 200, viz.colors.text, 14, 'center');
                                return;
                            }

                            var xMax = Math.max(10, observedLRT + 3, VizEngine.quantile(bootstrapStats, 0.95) + 2);
                            var nBins = 20;
                            var binWidth = xMax / nBins;
                            var counts = new Array(nBins).fill(0);
                            for (var i = 0; i < bootstrapStats.length; i++) {
                                var idx = Math.min(Math.floor(bootstrapStats[i] / binWidth), nBins - 1);
                                counts[idx]++;
                            }
                            var maxCount = Math.max.apply(null, counts);
                            if (maxCount === 0) maxCount = 1;

                            var toPixelX = function(x) { return 60 + (x / xMax) * 480; };
                            var barMaxH = 280;

                            for (var i = 0; i < nBins; i++) {
                                var barH = (counts[i] / maxCount) * barMaxH;
                                var x1 = toPixelX(i * binWidth);
                                var x2 = toPixelX((i + 1) * binWidth);
                                ctx.fillStyle = viz.colors.blue + '88';
                                ctx.fillRect(x1, 340 - barH, x2 - x1 - 1, barH);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(x1, 340 - barH, x2 - x1 - 1, barH);
                            }

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.setLineDash([6, 4]);
                            var obsX = toPixelX(observedLRT);
                            ctx.beginPath();
                            ctx.moveTo(obsX, 340);
                            ctx.lineTo(obsX, 30);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            var pVal = 0;
                            for (var i = 0; i < bootstrapStats.length; i++) {
                                if (bootstrapStats[i] >= observedLRT) pVal++;
                            }
                            pVal = (pVal + 1) / (bootstrapStats.length + 1);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var x = 0; x <= xMax; x += 2) {
                                ctx.fillText(x.toFixed(0), toPixelX(x), 345);
                            }

                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var c = 0; c <= maxCount; c += Math.max(1, Math.round(maxCount / 5))) {
                                var py = 340 - (c / maxCount) * barMaxH;
                                ctx.fillText(c, 54, py);
                            }

                            viz.screenText('LRT statistic', 300, 385, viz.colors.white, 13, 'center');
                            ctx.save();
                            ctx.translate(18, 185);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Count', 0, 0);
                            ctx.restore();

                            viz.screenText('Observed LRT = ' + observedLRT.toFixed(1), obsX + 5, 45, viz.colors.red, 12, 'left');
                            viz.screenText('Bootstrap p-value = ' + pVal.toFixed(3), 300, 18, viz.colors.yellow, 14, 'center');
                            viz.screenText('B = ' + bootstrapStats.length + ' replicates', 450, 55, viz.colors.text, 11, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Observed LRT', 0.5, 10, observedLRT, 0.5, function(val) {
                            observedLRT = val;
                            draw();
                        });

                        VizEngine.createSlider(controls, 'Groups', 5, 30, nGroups, 1, function(val) {
                            nGroups = Math.round(val);
                        });

                        VizEngine.createButton(controls, 'Run Bootstrap', function() {
                            simulateBootstrap();
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A parametric bootstrap with \\(B = 999\\) for testing a random slope yields 42 bootstrap LRT statistics exceeding the observed value of 6.8. Compute the bootstrap p-value. If we used the chi-bar-squared \\(\\frac{1}{4}\\chi^2_0 + \\frac{1}{2}\\chi^2_1 + \\frac{1}{4}\\chi^2_2\\) approximation, would you expect a similar p-value? Explain.',
                    hint: 'The bootstrap p-value formula includes the +1 correction. For the chi-bar-squared, compute the tail probability of 6.8 under the mixture.',
                    solution: 'The bootstrap p-value is \\((42 + 1)/(999 + 1) = 43/1000 = 0.043\\). Under the chi-bar-squared \\(\\frac{1}{4}\\chi^2_0 + \\frac{1}{2}\\chi^2_1 + \\frac{1}{4}\\chi^2_2\\): \\(P(\\Lambda > 6.8) = 0 + \\frac{1}{2}P(\\chi^2_1 > 6.8) + \\frac{1}{4}P(\\chi^2_2 > 6.8)\\). We have \\(P(\\chi^2_1 > 6.8) \\approx 0.0091\\) and \\(P(\\chi^2_2 > 6.8) \\approx 0.0334\\), giving \\(0 + 0.5(0.0091) + 0.25(0.0334) = 0.00455 + 0.00835 = 0.0129\\). The chi-bar-squared p-value (0.013) is substantially smaller than the bootstrap p-value (0.043). This discrepancy can arise because (i) the chi-bar-squared uses independent-component weights which may not apply when the random intercept and slope are correlated, and (ii) finite-sample effects make the asymptotic approximation inaccurate with few groups.'
                },
                {
                    question: 'Describe how you would implement a "fast" sequential parametric bootstrap that avoids running all \\(B\\) replicates when the result is clearly significant or clearly non-significant.',
                    hint: 'Think about monitoring the running p-value and stopping early. What determines the precision needed?',
                    solution: 'A sequential bootstrap works as follows: (1) Set a maximum \\(B_{\\max}\\) (e.g., 9999) and a batch size \\(b\\) (e.g., 100). (2) After each batch, compute the running p-value \\(\\hat{p} = (r + 1)/(m + 1)\\) where \\(r\\) is the number of exceedances and \\(m\\) is the current number of bootstrap samples. (3) Compute a 95% confidence interval for the true p-value: \\(\\hat{p} \\pm 1.96\\sqrt{\\hat{p}(1-\\hat{p})/(m+1)}\\). (4) If the entire confidence interval is below \\(\\alpha\\) (clearly significant) or above \\(\\alpha\\) (clearly non-significant), stop. (5) Otherwise, continue to the next batch. This "spending" approach can reduce computation by an order of magnitude when the true p-value is far from the threshold. For example, if the true p-value is 0.001, we might stop after 200 replicates with 0 exceedances, since the upper confidence bound would be approximately \\(3/201 \\approx 0.015 < 0.05\\). If the true p-value is 0.5, we might stop after just 50 replicates.'
                }
            ]
        },

        // ======= SECTION 6 =======
        {
            id: 'ch11-sec06',
            title: 'Comparing Nested and Non-Nested Models',
            content: `
                <h2>Comparing Nested and Non-Nested Models</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: When Models Are Not Subsets of Each Other</div>
                    <div class="env-body">
                        <p>So far we have focused on nested models, where one model is a special case of the other. But in practice, we often want to compare models that are not nested: for example, a model with a random intercept grouped by classroom versus one grouped by school, or a model with AR(1) residual correlation versus one with compound symmetry. For such comparisons, likelihood ratio tests are not available, and we must rely on information criteria or other techniques.</p>
                    </div>
                </div>

                <h3>Nested Model Comparisons: A Summary</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.7 (Nested Models)</div>
                    <div class="env-body">
                        <p>Model \\(M_0\\) is nested within \\(M_1\\) if \\(M_0\\) can be obtained from \\(M_1\\) by setting specific parameter constraints. For mixed models, nesting can occur in:</p>
                        <ul>
                            <li><strong>Fixed effects:</strong> removing predictors from \\(\\mathbf{X}\\) (requires ML for comparison)</li>
                            <li><strong>Random effects:</strong> removing random effects or constraining covariance structure (can use REML if fixed effects are identical)</li>
                            <li><strong>Both:</strong> simultaneous changes (requires ML)</li>
                        </ul>
                    </div>
                </div>

                <p>For nested models, the recommended strategy depends on what differs:</p>

                <table style="width:100%;border-collapse:collapse;margin:1em 0;">
                    <thead>
                        <tr style="border-bottom:2px solid #30363d;">
                            <th style="text-align:left;padding:8px;color:#c9d1d9;">Comparison Type</th>
                            <th style="text-align:left;padding:8px;color:#c9d1d9;">Estimation</th>
                            <th style="text-align:left;padding:8px;color:#c9d1d9;">Test / Criterion</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:8px;color:#8b949e;">Different fixed effects, same random</td>
                            <td style="padding:8px;color:#8b949e;">ML</td>
                            <td style="padding:8px;color:#8b949e;">LRT, AIC, BIC (F-test for small samples)</td>
                        </tr>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:8px;color:#8b949e;">Same fixed effects, different random</td>
                            <td style="padding:8px;color:#8b949e;">REML (preferred) or ML</td>
                            <td style="padding:8px;color:#8b949e;">LRT with chi-bar-squared or bootstrap</td>
                        </tr>
                        <tr style="border-bottom:1px solid #21262d;">
                            <td style="padding:8px;color:#8b949e;">Both differ</td>
                            <td style="padding:8px;color:#8b949e;">ML</td>
                            <td style="padding:8px;color:#8b949e;">AIC, BIC (LRT only if truly nested)</td>
                        </tr>
                    </tbody>
                </table>

                <h3>Non-Nested Model Comparisons</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.8 (Non-Nested Models)</div>
                    <div class="env-body">
                        <p>Two models \\(M_1\\) and \\(M_2\\) are non-nested if neither can be obtained as a special case of the other. Examples in mixed models include:</p>
                        <ul>
                            <li>Different grouping structures (e.g., random effects by subject vs. by region)</li>
                            <li>Different covariance structures (compound symmetry vs. AR(1) vs. Toeplitz)</li>
                            <li>Different distributional assumptions (Gaussian vs. t-distributed random effects)</li>
                        </ul>
                    </div>
                </div>

                <p>For non-nested models, the main tools are:</p>

                <h4>1. Information Criteria</h4>
                <p>AIC and BIC can compare any models fit to the same data, whether nested or not. The model with the smaller criterion value is preferred. When using ML likelihoods, both fixed and random effects comparisons are valid.</p>

                <h4>2. Vuong Test</h4>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.9 (Vuong Test for Non-Nested Models)</div>
                    <div class="env-body">
                        <p>The Vuong (1989) test compares two non-nested models by testing whether their KL divergences to the true model are equal. The test statistic is based on the individual log-likelihood ratios \\(d_i = \\log p_1(y_i \\mid \\hat{\\boldsymbol{\\theta}}_1) - \\log p_2(y_i \\mid \\hat{\\boldsymbol{\\theta}}_2)\\):</p>
                        \\[
                            V = \\frac{\\bar{d}\\sqrt{n}}{s_d} \\xrightarrow{d} N(0, 1) \\quad \\text{under } H_0: \\text{models equally close to truth}
                        \\]
                        <p>where \\(\\bar{d}\\) and \\(s_d\\) are the sample mean and standard deviation of the \\(d_i\\). A significant positive \\(V\\) favors \\(M_1\\); a significant negative \\(V\\) favors \\(M_2\\).</p>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Warning: Vuong Test with Clustered Data</div>
                    <div class="env-body">
                        <p>The standard Vuong test assumes independent observations. In mixed models with clustered data, the test must be modified: compute \\(d_j\\) at the cluster level (using the marginal likelihood contribution of each cluster) rather than at the observation level. Otherwise, the standard errors are too small and the test over-rejects.</p>
                    </div>
                </div>

                <h4>3. Cross-Validation</h4>
                <p>Leave-one-cluster-out cross-validation is particularly natural for mixed models. For each cluster \\(j\\), fit the model to all other clusters, predict outcomes in cluster \\(j\\), and compute the prediction error. The model with smaller total cross-validated prediction error is preferred. This approach handles both nested and non-nested comparisons and provides a direct assessment of predictive ability.</p>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A longitudinal study of 200 patients fits three models with ML: Model A uses compound symmetry (\\(\\ell_A = -1520, k_A = 8\\)), Model B uses AR(1) correlation (\\(\\ell_B = -1515, k_B = 8\\)), and Model C uses unstructured covariance with 4 time points (\\(\\ell_C = -1508, k_C = 16\\)). Models A and B are non-nested. Compute AIC for each and determine which model is preferred. Can an LRT compare A and B? Why or why not?',
                    hint: 'A and B have the same number of parameters but different structures. LRT requires nesting.',
                    solution: 'AIC values: Model A: \\(-2(-1520) + 2(8) = 3056\\); Model B: \\(-2(-1515) + 2(8) = 3046\\); Model C: \\(-2(-1508) + 2(16) = 3048\\). The preferred model under AIC is Model B (3046 is smallest). An LRT cannot compare A and B because they are non-nested: compound symmetry has equal correlations \\(\\rho\\) at all lags, while AR(1) has \\(\\rho^k\\) at lag \\(k\\). Neither is a special case of the other (setting \\(\\rho = 0\\) in both gives independence, but no parameter choice in one gives the other\'s structure for \\(\\rho \\neq 0\\)). Both are nested within Model C (unstructured), so LRT could compare A vs C or B vs C. Interestingly, Model C (which is the most flexible) has a slightly higher AIC than B due to the penalty for its 16 parameters.'
                },
                {
                    question: 'You want to compare a model with random effects grouped by school (20 schools) to a model with random effects grouped by neighborhood (30 neighborhoods). These are non-nested. Describe how you would conduct this comparison using leave-one-cluster-out cross-validation, and discuss what "cluster" means in each case.',
                    hint: 'The "cluster" for cross-validation should match the random effects grouping for each model. But this creates a comparability issue.',
                    solution: 'For the school model, a natural approach is leave-one-school-out CV: for each of the 20 schools, fit the model to the other 19 schools and predict outcomes for the held-out school. For the neighborhood model, leave-one-neighborhood-out CV: for each of the 30 neighborhoods, fit the model to the other 29 and predict. However, there is a comparability issue: the two CV schemes hold out different amounts of data, and the prediction tasks differ. A resolution is to use a common hold-out scheme: for example, randomly split observations into \\(K\\) folds (ignoring grouping), fit each model on each training fold, and evaluate predictions on the test fold. This ensures both models are evaluated on exactly the same prediction task. However, this ignores the cluster structure, which can lead to optimistic estimates if observations in the same cluster appear in both train and test. A better approach might be to use a "nested" CV where entire groups are held out, but this requires careful thought about which groups to hold out. Alternatively, information criteria (AIC/BIC computed from ML likelihoods) provide a simpler comparison, since both models are fit to the same data and use the same observations.'
                }
            ]
        },

        // ======= SECTION 7 =======
        {
            id: 'ch11-sec07',
            title: 'Small-Sample Corrections: Kenward-Roger and Satterthwaite',
            content: `
                <h2>Small-Sample Corrections: Kenward-Roger and Satterthwaite</h2>

                <div class="env-block intuition">
                    <div class="env-title">Intuition: When Asymptotics Fail</div>
                    <div class="env-body">
                        <p>The Wald test and t-test for fixed effects in mixed models rely on asymptotic normality: \\(\\hat{\\beta}_j / \\text{se}(\\hat{\\beta}_j) \\sim N(0,1)\\). But "asymptotic" means what? In a mixed model with 10 clusters, the effective sample size for between-cluster parameters is 10, not 500. With so few effective degrees of freedom, the normal approximation is poor, and the distribution of the test statistic is closer to a t-distribution. The Kenward-Roger and Satterthwaite corrections address this by estimating appropriate degrees of freedom.</p>
                    </div>
                </div>

                <h3>The Degrees of Freedom Problem</h3>

                <p>In ordinary linear regression with \\(n\\) observations and \\(p\\) parameters, test statistics for individual coefficients follow a \\(t_{n-p}\\) distribution. In mixed models, the analog of \\(n - p\\) is ambiguous:</p>
                <ul>
                    <li>A cluster-level predictor effectively has only \\(J\\) observations (number of clusters), not \\(N\\).</li>
                    <li>An observation-level predictor has closer to \\(N - p\\) degrees of freedom.</li>
                    <li>A predictor that varies both within and between clusters has intermediate degrees of freedom.</li>
                </ul>
                <p>Software like SAS (PROC MIXED) and R (lmerTest) implement the Kenward-Roger or Satterthwaite approximations to determine these degrees of freedom.</p>

                <h3>The Satterthwaite Approximation</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.10 (Satterthwaite Degrees of Freedom)</div>
                    <div class="env-body">
                        <p>The Satterthwaite approximation estimates the denominator degrees of freedom for testing \\(H_0: \\beta_j = 0\\) by matching the first two moments of the distribution of \\(\\hat{\\beta}_j / \\text{se}(\\hat{\\beta}_j)\\) to a \\(t\\)-distribution. The degrees of freedom are:</p>
                        \\[
                            \\nu_j = \\frac{2[\\text{Var}(\\hat{\\beta}_j)]^2}{\\text{Var}[\\text{Var}(\\hat{\\beta}_j)]}
                        \\]
                        <p>The numerator involves the variance of \\(\\hat{\\beta}_j\\), and the denominator involves the variance of this variance (how uncertain we are about the standard error itself). The latter is estimated via the delta method from the observed or expected information matrix for the variance parameters \\(\\boldsymbol{\\theta}\\).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 11.5 (Satterthwaite Implementation)</div>
                    <div class="env-body">
                        <p>In the R package lmerTest, the Satterthwaite degrees of freedom are computed as follows. Let \\(\\mathbf{C} = (\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X})^{-1}\\), so \\(\\text{Var}(\\hat{\\beta}_j) = C_{jj}\\). Then:</p>
                        \\[
                            \\text{Var}(C_{jj}) \\approx \\sum_{r,s} \\frac{\\partial C_{jj}}{\\partial \\theta_r} \\frac{\\partial C_{jj}}{\\partial \\theta_s} [\\mathcal{I}^{-1}(\\boldsymbol{\\theta})]_{rs}
                        \\]
                        <p>where \\(\\mathcal{I}(\\boldsymbol{\\theta})\\) is the observed information matrix for the variance parameters. The partial derivatives \\(\\partial C_{jj}/\\partial \\theta_r\\) are computed numerically.</p>
                    </div>
                </div>

                <h3>The Kenward-Roger Correction</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition 11.11 (Kenward-Roger Correction)</div>
                    <div class="env-body">
                        <p>The Kenward-Roger (1997) correction goes beyond Satterthwaite in two ways:</p>
                        <ol>
                            <li><strong>Adjusted covariance matrix:</strong> The variance-covariance matrix of \\(\\hat{\\boldsymbol{\\beta}}\\) is adjusted to account for the fact that \\(\\boldsymbol{\\theta}\\) is estimated, not known:
                            \\[
                                \\text{Var}_{\\text{KR}}(\\hat{\\boldsymbol{\\beta}}) = \\mathbf{C} + \\boldsymbol{\\Phi}
                            \\]
                            where \\(\\boldsymbol{\\Phi}\\) is a small-sample bias correction matrix that inflates the standard errors.</li>
                            <li><strong>Scaled F-statistic:</strong> For testing \\(H_0: \\mathbf{L}\\boldsymbol{\\beta} = \\mathbf{0}\\), the Wald statistic \\(F_0 = \\frac{1}{q}(\\mathbf{L}\\hat{\\boldsymbol{\\beta}})^\\top(\\mathbf{L}\\text{Var}_{\\text{KR}}(\\hat{\\boldsymbol{\\beta}})\\mathbf{L}^\\top)^{-1}(\\mathbf{L}\\hat{\\boldsymbol{\\beta}})\\) is compared to \\(F_{q, \\nu}\\) with degrees of freedom \\(\\nu\\) computed by a moment-matching procedure.</li>
                        </ol>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 11.6 (Kenward-Roger Bias Correction)</div>
                    <div class="env-body">
                        <p>The bias correction matrix \\(\\boldsymbol{\\Phi}\\) in the Kenward-Roger approach satisfies:</p>
                        \\[
                            \\boldsymbol{\\Phi} = \\mathbf{C}\\left(\\sum_{r,s} [\\mathcal{I}^{-1}]_{rs} \\mathbf{W}_r \\mathbf{C} \\mathbf{W}_s\\right)\\mathbf{C}
                        \\]
                        <p>where \\(\\mathbf{W}_r = \\mathbf{X}^\\top \\mathbf{V}^{-1}(\\partial \\mathbf{V}/\\partial \\theta_r)\\mathbf{V}^{-1}\\mathbf{X}\\). This correction is always non-negative definite, so Kenward-Roger standard errors are always at least as large as the naive ones.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 11.5 (Impact of Corrections)</div>
                    <div class="env-body">
                        <p>A clinical trial with 15 clinics (clusters) and 200 patients tests whether a treatment effect \\(\\beta_1\\) is significant. Results:</p>
                        <table style="width:100%;border-collapse:collapse;margin:0.5em 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #30363d;">
                                    <th style="text-align:left;padding:6px;color:#c9d1d9;">Method</th>
                                    <th style="text-align:center;padding:6px;color:#c9d1d9;">SE</th>
                                    <th style="text-align:center;padding:6px;color:#c9d1d9;">df</th>
                                    <th style="text-align:center;padding:6px;color:#c9d1d9;">t-stat</th>
                                    <th style="text-align:center;padding:6px;color:#c9d1d9;">p-value</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:6px;color:#8b949e;">Wald (normal)</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">0.42</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">Inf</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">2.38</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">0.017</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:6px;color:#8b949e;">Satterthwaite</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">0.42</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">13.2</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">2.38</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">0.034</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:6px;color:#8b949e;">Kenward-Roger</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">0.47</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">12.8</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">2.13</td>
                                    <td style="text-align:center;padding:6px;color:#8b949e;">0.054</td>
                                </tr>
                            </tbody>
                        </table>
                        <p>The Wald test gives \\(p = 0.017\\) (significant at 5%), Satterthwaite gives \\(p = 0.034\\) (still significant), but Kenward-Roger gives \\(p = 0.054\\) (not significant at 5%). With only 15 clusters, the treatment effect operates at the cluster level, and the effective degrees of freedom are approximately 13, not 198. The KR correction further inflates the standard error from 0.42 to 0.47, reflecting additional uncertainty from estimating variance components. This example demonstrates that the choice of correction can change the conclusion.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark 11.6 (Practical Recommendations)</div>
                    <div class="env-body">
                        <p>Current best practices suggest:</p>
                        <ul>
                            <li>Use <strong>Kenward-Roger</strong> when testing fixed effects with few clusters (< 50). It is the gold standard for F-tests in mixed models.</li>
                            <li>Use <strong>Satterthwaite</strong> as a computationally cheaper alternative. It is the default in lmerTest and gives similar results in most settings.</li>
                            <li>Use the <strong>normal approximation</strong> (Wald test) only when the number of clusters is large (> 50-100).</li>
                            <li>For variance component testing, use the <strong>parametric bootstrap</strong> or <strong>chi-bar-squared</strong> LRT rather than these corrections.</li>
                            <li>Neither correction addresses the fundamental problem of having too few clusters. With fewer than 5-10 clusters, even KR may not perform well.</li>
                        </ul>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A mixed model has 8 schools with 25 students each, and a school-level treatment indicator. The naive Wald test gives \\(t = 2.45\\) with a p-value of 0.014. The Satterthwaite approximation yields \\(\\nu = 6.3\\) degrees of freedom. Compute the Satterthwaite-corrected p-value and explain why it differs from the Wald p-value.',
                    hint: 'Use the t-distribution with 6.3 df. The p-value is \\(2 \\times P(t_{6.3} > 2.45)\\).',
                    solution: 'The Satterthwaite-corrected p-value is \\(2 \\times P(t_{6.3} > 2.45)\\). Using the t-distribution with 6.3 df, \\(P(t_{6.3} > 2.45) \\approx 0.024\\), giving a two-sided p-value of approximately 0.048. The Wald p-value (0.014) uses the normal distribution, which has thinner tails than \\(t_{6.3}\\). With only 8 schools, the treatment effect is effectively estimated from 8 independent data points (school means), giving roughly \\(8 - 2 = 6\\) residual degrees of freedom. The Satterthwaite procedure correctly identifies that we have about 6 degrees of freedom, not 198 (= 200 - 2). The t-distribution with 6 df has much heavier tails than the normal, reflecting the additional uncertainty from estimating the between-school variance with only 8 schools. The conclusion changes from clearly significant (Wald) to borderline significant (Satterthwaite).'
                },
                {
                    question: 'Explain conceptually why the Kenward-Roger standard error is always at least as large as the naive standard error \\(\\sqrt{C_{jj}}\\). What source of uncertainty does the correction \\(\\boldsymbol{\\Phi}\\) capture?',
                    hint: 'Think about what happens when you treat estimated variance components as if they were known.',
                    solution: 'The naive standard error \\(\\sqrt{C_{jj}} = \\sqrt{[(\\mathbf{X}^\\top\\mathbf{V}^{-1}\\mathbf{X})^{-1}]_{jj}}\\) is computed as if the variance-covariance matrix \\(\\mathbf{V}\\) were known exactly. In reality, \\(\\mathbf{V} = \\mathbf{V}(\\boldsymbol{\\theta})\\) depends on the estimated variance parameters \\(\\hat{\\boldsymbol{\\theta}}\\), which are themselves random variables estimated from the data. The correction matrix \\(\\boldsymbol{\\Phi}\\) captures this additional source of variability: the uncertainty in \\(\\hat{\\boldsymbol{\\beta}}\\) arising from the uncertainty in \\(\\hat{\\boldsymbol{\\theta}}\\). Mathematically, \\(\\text{Var}(\\hat{\\boldsymbol{\\beta}}) = E[\\text{Var}(\\hat{\\boldsymbol{\\beta}} \\mid \\boldsymbol{\\theta})] + \\text{Var}[E(\\hat{\\boldsymbol{\\beta}} \\mid \\boldsymbol{\\theta})]\\). The naive variance is the first term only (evaluated at \\(\\hat{\\boldsymbol{\\theta}}\\)), while \\(\\boldsymbol{\\Phi}\\) approximates the second term. Since \\(\\boldsymbol{\\Phi}\\) is non-negative definite (it is a sum of outer products weighted by the positive definite inverse information matrix), the KR variance is always at least as large as the naive variance. The inflation is greatest when (a) there are few clusters (so \\(\\hat{\\boldsymbol{\\theta}}\\) is uncertain) and (b) the fixed effect is strongly influenced by the variance structure (e.g., cluster-level predictors whose inference depends heavily on the between-cluster variance).'
                }
            ]
        }
    ]
});
