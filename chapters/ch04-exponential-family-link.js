window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Exponential Family & Link Functions',
    subtitle: 'Unifying Framework for GLMs',
    sections: [
        // ============================================================
        // Section 1: One-Parameter Exponential Families
        // ============================================================
        {
            id: 'ch04-sec01',
            title: 'One-Parameter Exponential Families',
            content: `
                <h2>One-Parameter Exponential Families</h2>

                <div class="env-block roadmap">
                    <div class="env-title">Chapter Overview</div>
                    <div class="env-body">
                        <p>Generalized linear models (GLMs) unify a wide range of regression models
                        under a single framework. The key ingredient that makes this unification possible
                        is the <strong>exponential family</strong> of distributions. In this chapter, we develop
                        the exponential family in detail, explore its remarkable mathematical properties,
                        and then introduce <strong>link functions</strong> that connect the mean of the response
                        to the linear predictor. By the end, you will understand why nearly every common
                        regression model (linear, logistic, Poisson, gamma, ...) is a special case of the GLM.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Exponential Families?</div>
                    <div class="env-body">
                        <p>Consider three familiar distributions: the Normal (for continuous outcomes),
                        the Bernoulli (for binary outcomes), and the Poisson (for counts). At first glance they
                        look completely different. Yet each can be written in a common algebraic form that
                        reveals shared structure. This shared form, the <em>exponential family representation</em>,
                        gives us automatic access to maximum likelihood theory, sufficient statistics,
                        and a natural parameterization that simplifies inference.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.1 (One-Parameter Exponential Family)</div>
                    <div class="env-body">
                        <p>A family of distributions is a <strong>one-parameter exponential family</strong>
                        if its density (or mass function) can be written as</p>
                        \\[
                            f(y \\mid \\theta) = a(y)\\, \\exp\\!\\bigl[\\,\\theta\\, t(y) - \\kappa(\\theta)\\,\\bigr]
                        \\]
                        <p>where</p>
                        <ul>
                            <li>\\(\\theta\\) is the <strong>natural (canonical) parameter</strong>,</li>
                            <li>\\(t(y)\\) is the <strong>sufficient statistic</strong>,</li>
                            <li>\\(\\kappa(\\theta)\\) is the <strong>cumulant (log-partition) function</strong>, ensuring
                                the density integrates to 1,</li>
                            <li>\\(a(y)\\) is a <strong>base measure</strong> that does not depend on \\(\\theta\\).</li>
                        </ul>
                        <p>The set \\(\\Theta = \\{\\theta : \\kappa(\\theta) < \\infty\\}\\) is called the
                        <strong>natural parameter space</strong>.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>Some references include a known dispersion parameter \\(\\phi\\) and write the density
                        in the form \\(f(y \\mid \\theta, \\phi) = a(y, \\phi)\\, \\exp\\bigl[\\{\\theta\\, y - \\kappa(\\theta)\\}/\\phi\\bigr]\\).
                        We will incorporate dispersion in later chapters; for now we focus on the core
                        one-parameter structure.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.1 (Normal Distribution)</div>
                    <div class="env-body">
                        <p>Let \\(Y \\sim N(\\mu, \\sigma^2)\\) with \\(\\sigma^2\\) known. Then</p>
                        \\[
                            f(y \\mid \\mu) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}}
                            \\exp\\!\\left[-\\frac{(y - \\mu)^2}{2\\sigma^2}\\right]
                            = \\underbrace{\\frac{1}{\\sqrt{2\\pi\\sigma^2}} e^{-y^2/(2\\sigma^2)}}_{a(y)}
                            \\exp\\!\\left[\\underbrace{\\frac{\\mu}{\\sigma^2}}_{\\theta}\\, y
                            - \\underbrace{\\frac{\\mu^2}{2\\sigma^2}}_{\\kappa(\\theta)}\\right].
                        \\]
                        <p>Here \\(\\theta = \\mu/\\sigma^2\\), \\(t(y) = y\\), and
                        \\(\\kappa(\\theta) = \\sigma^2 \\theta^2/2\\). The natural parameter space is
                        \\(\\Theta = \\mathbb{R}\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.2 (Bernoulli Distribution)</div>
                    <div class="env-body">
                        <p>Let \\(Y \\sim \\text{Bernoulli}(p)\\). Then</p>
                        \\[
                            f(y \\mid p) = p^y (1-p)^{1-y}
                            = \\exp\\!\\left[y \\ln\\frac{p}{1-p} + \\ln(1-p)\\right].
                        \\]
                        <p>Setting \\(\\theta = \\ln\\!\\bigl(p/(1-p)\\bigr)\\) (the log-odds), we get
                        \\(t(y) = y\\) and \\(\\kappa(\\theta) = \\ln(1 + e^\\theta)\\).
                        The natural parameter space is \\(\\Theta = \\mathbb{R}\\), and
                        \\(p = e^\\theta/(1 + e^\\theta)\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.3 (Poisson Distribution)</div>
                    <div class="env-body">
                        <p>Let \\(Y \\sim \\text{Poisson}(\\lambda)\\). Then</p>
                        \\[
                            f(y \\mid \\lambda) = \\frac{\\lambda^y e^{-\\lambda}}{y!}
                            = \\frac{1}{y!}\\, \\exp\\!\\bigl[y \\ln\\lambda - \\lambda\\bigr].
                        \\]
                        <p>Setting \\(\\theta = \\ln \\lambda\\), we have \\(t(y) = y\\),
                        \\(\\kappa(\\theta) = e^\\theta\\), and \\(a(y) = 1/y!\\).
                        The natural parameter space is \\(\\Theta = \\mathbb{R}\\)
                        (since \\(\\lambda = e^\\theta > 0\\) for all \\(\\theta\\)).</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Common Structure)</div>
                    <div class="env-body">
                        <p>In all three examples above, the sufficient statistic is simply \\(t(y) = y\\).
                        This is the <strong>canonical form</strong>, and it holds for most distributions
                        encountered in GLM theory. The distributions differ only in their base measure
                        \\(a(y)\\), cumulant function \\(\\kappa(\\theta)\\), and the mapping between the
                        canonical parameter \\(\\theta\\) and the mean \\(\\mu\\).</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch04-exp-family-gallery',
                    title: 'Exponential Family: Normal, Poisson, and Bernoulli',
                    description: 'See how Normal, Poisson, and Bernoulli distributions all share the exponential family form. Adjust the canonical parameter theta to watch each distribution change.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420, scale: 50, originX: 70, originY: 370
                        });

                        var theta = 0.5;

                        function draw() {
                            viz.clear();

                            var ctx = viz.ctx;

                            // Title
                            viz.screenText('Exponential Family Gallery', viz.width / 2, 18, viz.colors.white, 15, 'center');

                            // Panel dimensions (3 panels side by side)
                            var panelW = (viz.width - 20) / 3;
                            var panelH = viz.height - 60;
                            var panelY = 40;

                            // --- Panel 1: Normal ---
                            var p1x = 10;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(p1x, panelY, panelW - 5, panelH);

                            viz.screenText('Normal', p1x + panelW / 2 - 2, panelY + 16, viz.colors.blue, 13, 'center');
                            // theta = mu/sigma^2, fix sigma=1, so mu = theta
                            var mu = theta;
                            viz.screenText('theta = mu = ' + mu.toFixed(2), p1x + panelW / 2 - 2, panelY + 32, viz.colors.text, 10, 'center');

                            // Draw normal PDF in panel
                            var baseY1 = panelY + panelH - 15;
                            var scaleY1 = panelH - 60;
                            var xMin1 = -3, xMax1 = 5;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = xMin1 + (xMax1 - xMin1) * i / 200;
                                var pdfVal = VizEngine.normalPDF(x, mu, 1);
                                var px = p1x + 10 + (x - xMin1) / (xMax1 - xMin1) * (panelW - 25);
                                var py = baseY1 - pdfVal * scaleY1 * 2;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(p1x + 10, baseY1);
                            ctx.lineTo(p1x + panelW - 15, baseY1);
                            ctx.stroke();

                            // --- Panel 2: Bernoulli ---
                            var p2x = p1x + panelW;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(p2x, panelY, panelW - 5, panelH);

                            viz.screenText('Bernoulli', p2x + panelW / 2 - 2, panelY + 16, viz.colors.orange, 13, 'center');
                            var pBern = Math.exp(theta) / (1 + Math.exp(theta));
                            viz.screenText('theta = ' + theta.toFixed(2) + ', p = ' + pBern.toFixed(3), p2x + panelW / 2 - 2, panelY + 32, viz.colors.text, 10, 'center');

                            var baseY2 = panelY + panelH - 15;
                            var scaleY2 = panelH - 60;
                            var barW2 = 30;
                            // P(Y=0) bar
                            var bar0x = p2x + panelW / 2 - 40;
                            var bar0h = (1 - pBern) * scaleY2;
                            ctx.fillStyle = viz.colors.orange + '88';
                            ctx.fillRect(bar0x, baseY2 - bar0h, barW2, bar0h);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.strokeRect(bar0x, baseY2 - bar0h, barW2, bar0h);
                            viz.screenText('0', bar0x + barW2 / 2, baseY2 + 12, viz.colors.text, 10, 'center');

                            // P(Y=1) bar
                            var bar1x = p2x + panelW / 2 + 10;
                            var bar1h = pBern * scaleY2;
                            ctx.fillStyle = viz.colors.orange + '88';
                            ctx.fillRect(bar1x, baseY2 - bar1h, barW2, bar1h);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.strokeRect(bar1x, baseY2 - bar1h, barW2, bar1h);
                            viz.screenText('1', bar1x + barW2 / 2, baseY2 + 12, viz.colors.text, 10, 'center');

                            // x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(p2x + 10, baseY2);
                            ctx.lineTo(p2x + panelW - 15, baseY2);
                            ctx.stroke();

                            // --- Panel 3: Poisson ---
                            var p3x = p2x + panelW;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(p3x, panelY, panelW - 5, panelH);

                            viz.screenText('Poisson', p3x + panelW / 2 - 2, panelY + 16, viz.colors.green, 13, 'center');
                            var lam = Math.exp(theta);
                            viz.screenText('theta = ' + theta.toFixed(2) + ', lam = ' + lam.toFixed(2), p3x + panelW / 2 - 2, panelY + 32, viz.colors.text, 10, 'center');

                            var baseY3 = panelY + panelH - 15;
                            var scaleY3 = panelH - 60;
                            var maxK = Math.max(10, Math.ceil(lam + 4 * Math.sqrt(lam)));
                            maxK = Math.min(maxK, 20);
                            var maxPmf = 0;
                            for (var k = 0; k <= maxK; k++) {
                                maxPmf = Math.max(maxPmf, VizEngine.poissonPMF(k, lam));
                            }
                            if (maxPmf < 0.001) maxPmf = 1;

                            var barW3 = Math.max(4, (panelW - 30) / (maxK + 1) - 2);
                            for (var k = 0; k <= maxK; k++) {
                                var pmf = VizEngine.poissonPMF(k, lam);
                                var bx = p3x + 10 + k * (barW3 + 2);
                                var bh = (pmf / maxPmf) * scaleY3 * 0.9;
                                ctx.fillStyle = viz.colors.green + '88';
                                ctx.fillRect(bx, baseY3 - bh, barW3, bh);
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(bx, baseY3 - bh, barW3, bh);
                                if (maxK <= 12) {
                                    viz.screenText(String(k), bx + barW3 / 2, baseY3 + 10, viz.colors.text, 8, 'center');
                                }
                            }

                            // x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(p3x + 10, baseY3);
                            ctx.lineTo(p3x + panelW - 15, baseY3);
                            ctx.stroke();

                            // Shared formula at bottom
                            viz.screenText('f(y|theta) = a(y) exp[ theta t(y) - kappa(theta) ]', viz.width / 2, viz.height - 5, viz.colors.yellow, 11, 'center');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Canonical parameter theta', -2, 3, theta, 0.1, function(val) {
                            theta = val;
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Exponential distribution \\(Y \\sim \\text{Exp}(\\lambda)\\) with density \\(f(y) = \\lambda e^{-\\lambda y}\\) for \\(y \\ge 0\\) belongs to the one-parameter exponential family. Identify \\(\\theta\\), \\(t(y)\\), \\(\\kappa(\\theta)\\), and \\(a(y)\\).',
                    hint: 'Write the density as \\(\\exp[\\theta \\cdot t(y) - \\kappa(\\theta)] \\cdot a(y)\\) and identify each component. What is a natural choice for \\(\\theta\\)?',
                    solution: 'We write \\(f(y) = \\lambda e^{-\\lambda y} = \\exp[\\ln \\lambda - \\lambda y]\\) for \\(y \\ge 0\\). Setting \\(\\theta = -\\lambda\\), we get \\(t(y) = y\\), \\(\\kappa(\\theta) = -\\ln(-\\theta) = -\\ln \\lambda\\), and \\(a(y) = \\mathbf{1}(y \\ge 0)\\). The natural parameter space is \\(\\Theta = (-\\infty, 0)\\) so that \\(\\lambda = -\\theta > 0\\). We verify: \\(f(y) = \\mathbf{1}(y \\ge 0) \\exp[\\theta y - (-\\ln(-\\theta))] = \\mathbf{1}(y \\ge 0) \\cdot (-\\theta) \\exp(\\theta y) = \\lambda e^{-\\lambda y}\\) as required.'
                },
                {
                    question: 'Consider the Gamma distribution with known shape \\(\\alpha\\) and density \\(f(y) = \\frac{\\beta^\\alpha}{\\Gamma(\\alpha)} y^{\\alpha-1} e^{-\\beta y}\\) for \\(y > 0\\). Write this in exponential family form and identify all components.',
                    hint: 'Treat \\(\\alpha\\) as a known constant (not a parameter). The canonical parameter should involve \\(\\beta\\).',
                    solution: 'We write \\(f(y) = \\frac{y^{\\alpha-1}}{\\Gamma(\\alpha)} \\cdot \\exp[-\\beta y + \\alpha \\ln \\beta]\\). Setting \\(\\theta = -\\beta\\) (so \\(\\theta < 0\\)), we get: \\(t(y) = y\\), \\(\\kappa(\\theta) = -\\alpha \\ln(-\\theta)\\), and \\(a(y) = y^{\\alpha-1}/\\Gamma(\\alpha)\\) for \\(y > 0\\). The natural parameter space is \\(\\Theta = (-\\infty, 0)\\). Note that \\(\\kappa\'(\\theta) = -\\alpha/\\theta = \\alpha/\\beta\\), which equals \\(E[Y]\\), consistent with the general theory we develop below.'
                }
            ]
        },

        // ============================================================
        // Section 2: Sufficient Statistics and Canonical Parameters
        // ============================================================
        {
            id: 'ch04-sec02',
            title: 'Sufficient Statistics and Canonical Parameters',
            content: `
                <h2>Sufficient Statistics and Canonical Parameters</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why Sufficiency Matters</div>
                    <div class="env-body">
                        <p>A sufficient statistic captures all the information in the data about the parameter.
                        One of the most elegant features of exponential families is that they always admit a
                        <em>fixed-dimensional</em> sufficient statistic, regardless of sample size.
                        This property is, in fact, essentially <em>characteristic</em> of exponential families.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 4.1 (Factorization and Sufficiency)</div>
                    <div class="env-body">
                        <p>For an i.i.d. sample \\(Y_1, \\ldots, Y_n\\) from an exponential family
                        \\(f(y \\mid \\theta) = a(y) \\exp[\\theta\\, t(y) - \\kappa(\\theta)]\\),
                        the statistic</p>
                        \\[
                            T = \\sum_{i=1}^n t(Y_i)
                        \\]
                        <p>is <strong>sufficient</strong> for \\(\\theta\\). Moreover, \\(T\\) is a
                        <strong>minimal sufficient statistic</strong>.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The joint density of \\(Y_1, \\ldots, Y_n\\) is</p>
                        \\[
                            \\prod_{i=1}^n f(y_i \\mid \\theta)
                            = \\left[\\prod_{i=1}^n a(y_i)\\right]
                            \\exp\\!\\left[\\theta \\sum_{i=1}^n t(y_i) - n\\,\\kappa(\\theta)\\right].
                        \\]
                        <p>By the Fisher-Neyman factorization theorem, the joint density factors as
                        \\(g(T, \\theta) \\cdot h(y_1, \\ldots, y_n)\\) where
                        \\(g(T, \\theta) = \\exp[\\theta T - n\\kappa(\\theta)]\\) and
                        \\(h = \\prod_i a(y_i)\\). Hence \\(T\\) is sufficient for \\(\\theta\\).</p>
                        <p>Minimal sufficiency follows from the fact that the exponential family
                        has a full-rank representation (see Lehmann & Casella, 1998).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.2 (Canonical Parameterization)</div>
                    <div class="env-body">
                        <p>When the sufficient statistic is \\(t(y) = y\\), we say the exponential family
                        is in <strong>canonical form</strong>. The parameter \\(\\theta\\) is then called
                        the <strong>canonical parameter</strong>. In this case the density is</p>
                        \\[
                            f(y \\mid \\theta) = a(y) \\exp[\\theta\\, y - \\kappa(\\theta)].
                        \\]
                        <p>All three distributions in Examples 4.1, 4.2, and 4.3 are in canonical form.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.3 (Mean Parameterization)</div>
                    <div class="env-body">
                        <p>The <strong>mean parameter</strong> is \\(\\mu = E[Y] = \\kappa'(\\theta)\\).
                        There is a one-to-one mapping between \\(\\theta\\) and \\(\\mu\\) (provided
                        the family is minimal). The function \\(\\theta(\\mu)\\) that inverts this mapping
                        is called the <strong>canonical link</strong> (we will study it in Section 4).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.4 (Canonical Parameters for Common Distributions)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #30363d;">
                                    <th style="text-align:left;padding:4px 8px;">Distribution</th>
                                    <th style="text-align:left;padding:4px 8px;">Canonical \\(\\theta\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(\\kappa(\\theta)\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">Mean \\(\\mu = \\kappa'(\\theta)\\)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">\\(N(\\mu, \\sigma^2)\\)</td>
                                    <td style="padding:4px 8px;">\\(\\mu/\\sigma^2\\)</td>
                                    <td style="padding:4px 8px;">\\(\\sigma^2\\theta^2/2\\)</td>
                                    <td style="padding:4px 8px;">\\(\\sigma^2\\theta = \\mu\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">\\(\\text{Bernoulli}(p)\\)</td>
                                    <td style="padding:4px 8px;">\\(\\ln(p/(1-p))\\)</td>
                                    <td style="padding:4px 8px;">\\(\\ln(1+e^\\theta)\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta/(1+e^\\theta) = p\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">\\(\\text{Poisson}(\\lambda)\\)</td>
                                    <td style="padding:4px 8px;">\\(\\ln \\lambda\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta = \\lambda\\)</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">\\(\\text{Exp}(\\lambda)\\)</td>
                                    <td style="padding:4px 8px;">\\(-\\lambda\\)</td>
                                    <td style="padding:4px 8px;">\\(-\\ln(-\\theta)\\)</td>
                                    <td style="padding:4px 8px;">\\(-1/\\theta = 1/\\lambda\\)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 4.2 (Pitman-Koopman-Darmois)</div>
                    <div class="env-body">
                        <p>Under mild regularity conditions, if a family of distributions admits a
                        sufficient statistic whose dimension does not grow with the sample size \\(n\\),
                        then the family must be an exponential family.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>The Pitman-Koopman-Darmois theorem explains why exponential families occupy
                        such a central role in statistics: they are essentially the <em>only</em> families
                        for which sufficient statistics of fixed dimension exist. This makes them uniquely
                        tractable for inference.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'Let \\(Y_1, \\ldots, Y_n \\overset{\\text{iid}}{\\sim} \\text{Poisson}(\\lambda)\\). (a) What is the sufficient statistic \\(T\\)? (b) What is the distribution of \\(T\\)? (c) Find the MLE \\(\\hat{\\lambda}\\) using the fact that \\(\\hat{\\theta}\\) solves \\(\\kappa\'(\\hat{\\theta}) = T/n\\).',
                    hint: 'Recall that a sum of independent Poisson random variables is again Poisson. For part (c), use \\(\\kappa(\\theta) = e^\\theta\\).',
                    solution: '(a) From the exponential family form with \\(t(y) = y\\), the sufficient statistic is \\(T = \\sum_{i=1}^n Y_i\\). (b) Since the sum of independent Poisson variables is Poisson, \\(T \\sim \\text{Poisson}(n\\lambda)\\). (c) The score equation is \\(\\kappa\'(\\hat{\\theta}) = T/n\\). Since \\(\\kappa\'(\\theta) = e^\\theta = \\lambda\\), we get \\(\\hat{\\lambda} = T/n = \\bar{Y}\\). This is the sample mean, which is the MLE for the Poisson rate parameter.'
                },
                {
                    question: 'Consider the Binomial distribution \\(Y \\sim \\text{Binomial}(n, p)\\) where \\(n\\) is known. Show this belongs to the exponential family, identify the canonical parameter, and find the MLE of \\(p\\).',
                    hint: 'Write \\(\\binom{n}{y} p^y (1-p)^{n-y}\\) in exponential family form.',
                    solution: 'We write \\(f(y \\mid p) = \\binom{n}{y} p^y (1-p)^{n-y} = \\binom{n}{y} \\exp[y \\ln(p/(1-p)) + n \\ln(1-p)]\\). So \\(\\theta = \\ln(p/(1-p))\\) (the logit), \\(t(y) = y\\), \\(\\kappa(\\theta) = n \\ln(1+e^\\theta)\\), and \\(a(y) = \\binom{n}{y}\\). The mean is \\(\\kappa\'(\\theta) = n e^\\theta/(1+e^\\theta) = np\\). Setting \\(\\kappa\'(\\hat{\\theta}) = y\\) gives \\(\\hat{p} = y/n\\), the observed proportion.'
                },
                {
                    question: 'Give an example of a distribution that does NOT belong to the exponential family. Justify your answer by explaining which exponential family property fails.',
                    hint: 'Think about distributions whose support depends on the parameter (e.g., Uniform).',
                    solution: 'The Uniform distribution \\(Y \\sim \\text{Uniform}(0, \\theta)\\) with density \\(f(y \\mid \\theta) = (1/\\theta) \\cdot \\mathbf{1}(0 \\le y \\le \\theta)\\) does not belong to the exponential family. The indicator function \\(\\mathbf{1}(y \\le \\theta)\\) depends on both \\(y\\) and \\(\\theta\\) and cannot be factored into a product \\(a(y) \\cdot g(\\theta)\\). Equivalently, the support of the distribution \\([0, \\theta]\\) varies with the parameter, which violates a requirement for exponential families (the support must be independent of \\(\\theta\\)). Additionally, the sufficient statistic for \\(\\theta\\) is \\(Y_{(n)} = \\max(Y_1, \\ldots, Y_n)\\), whose dimension is fixed, but the density has a boundary that moves with \\(\\theta\\), violating the regularity conditions of the Pitman-Koopman-Darmois theorem.'
                }
            ]
        },

        // ============================================================
        // Section 3: Moment Generating Properties and Variance Functions
        // ============================================================
        {
            id: 'ch04-sec03',
            title: 'Moment Generating Properties and Variance Functions',
            content: `
                <h2>Moment Generating Properties and Variance Functions</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Cumulant Function Encodes Everything</div>
                    <div class="env-body">
                        <p>The cumulant function \\(\\kappa(\\theta)\\) is far more than a normalization constant.
                        Its derivatives generate all the cumulants (moments) of the distribution. In particular,
                        the first derivative gives the mean and the second derivative gives the variance.
                        This provides a remarkably elegant way to derive moments without direct integration.</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 4.3 (Cumulant Generating Property)</div>
                    <div class="env-body">
                        <p>For an exponential family in canonical form
                        \\(f(y \\mid \\theta) = a(y) \\exp[\\theta y - \\kappa(\\theta)]\\):</p>
                        <ol>
                            <li>\\(E[Y] = \\kappa'(\\theta)\\) (the mean)</li>
                            <li>\\(\\text{Var}(Y) = \\kappa''(\\theta)\\) (the variance)</li>
                        </ol>
                        <p>More generally, \\(\\kappa(\\theta)\\) is the <strong>cumulant generating function</strong>
                        evaluated at the natural parameter: the \\(r\\)-th cumulant is \\(\\kappa^{(r)}(\\theta)\\).</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The density integrates to 1:
                        \\(\\int a(y) \\exp[\\theta y - \\kappa(\\theta)]\\, dy = 1\\), i.e.,
                        \\(\\int a(y) e^{\\theta y}\\, dy = e^{\\kappa(\\theta)}\\).</p>
                        <p>Differentiating both sides with respect to \\(\\theta\\):</p>
                        \\[
                            \\int y\\, a(y) e^{\\theta y}\\, dy = \\kappa'(\\theta)\\, e^{\\kappa(\\theta)}.
                        \\]
                        <p>Dividing by \\(e^{\\kappa(\\theta)}\\) gives
                        \\(\\int y\\, f(y \\mid \\theta)\\, dy = \\kappa'(\\theta)\\), which is \\(E[Y] = \\kappa'(\\theta)\\).</p>
                        <p>Differentiating once more:</p>
                        \\[
                            \\int y^2 a(y) e^{\\theta y}\\, dy = [\\kappa''(\\theta) + (\\kappa'(\\theta))^2]\\, e^{\\kappa(\\theta)}.
                        \\]
                        <p>Hence \\(E[Y^2] = \\kappa''(\\theta) + (\\kappa'(\\theta))^2\\), and
                        \\(\\text{Var}(Y) = E[Y^2] - (E[Y])^2 = \\kappa''(\\theta)\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.5 (Verifying Moments)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #30363d;">
                                    <th style="text-align:left;padding:4px 8px;">Distribution</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(\\kappa(\\theta)\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(\\kappa'(\\theta) = E[Y]\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(\\kappa''(\\theta) = \\text{Var}(Y)\\)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Normal</td>
                                    <td style="padding:4px 8px;">\\(\\sigma^2\\theta^2/2\\)</td>
                                    <td style="padding:4px 8px;">\\(\\sigma^2\\theta = \\mu\\)</td>
                                    <td style="padding:4px 8px;">\\(\\sigma^2\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Bernoulli</td>
                                    <td style="padding:4px 8px;">\\(\\ln(1+e^\\theta)\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta/(1+e^\\theta) = p\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta/(1+e^\\theta)^2 = p(1-p)\\)</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">Poisson</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta = \\lambda\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\theta = \\lambda\\)</td>
                                </tr>
                            </tbody>
                        </table>
                        <p>For Poisson, the mean equals the variance, a fundamental property that
                        emerges naturally from the cumulant function.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.4 (Variance Function)</div>
                    <div class="env-body">
                        <p>The <strong>variance function</strong> \\(V(\\mu)\\) expresses the variance of \\(Y\\)
                        as a function of the mean \\(\\mu\\):</p>
                        \\[
                            \\text{Var}(Y) = \\phi\\, V(\\mu)
                        \\]
                        <p>where \\(\\phi\\) is a dispersion parameter (equal to 1 for Bernoulli and Poisson).
                        The variance function characterizes the distribution within the exponential family.</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.6 (Variance Functions)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #30363d;">
                                    <th style="text-align:left;padding:4px 8px;">Distribution</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(V(\\mu)\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(\\phi\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(\\text{Var}(Y)\\)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Normal</td>
                                    <td style="padding:4px 8px;">1</td>
                                    <td style="padding:4px 8px;">\\(\\sigma^2\\)</td>
                                    <td style="padding:4px 8px;">\\(\\sigma^2\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Bernoulli</td>
                                    <td style="padding:4px 8px;">\\(\\mu(1-\\mu)\\)</td>
                                    <td style="padding:4px 8px;">1</td>
                                    <td style="padding:4px 8px;">\\(p(1-p)\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Poisson</td>
                                    <td style="padding:4px 8px;">\\(\\mu\\)</td>
                                    <td style="padding:4px 8px;">1</td>
                                    <td style="padding:4px 8px;">\\(\\lambda\\)</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">Gamma</td>
                                    <td style="padding:4px 8px;">\\(\\mu^2\\)</td>
                                    <td style="padding:4px 8px;">\\(1/\\alpha\\)</td>
                                    <td style="padding:4px 8px;">\\(\\mu^2/\\alpha\\)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 4.4 (Variance Function Characterization)</div>
                    <div class="env-body">
                        <p>The variance function \\(V(\\mu)\\) uniquely determines the exponential family
                        distribution (up to the dispersion parameter). That is, two exponential family
                        distributions with the same variance function must be the same distribution.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark</div>
                    <div class="env-body">
                        <p>The variance function is central to GLM theory. It controls the weights
                        in the iteratively reweighted least squares (IRLS) algorithm used to fit GLMs,
                        and it determines how residuals should be scaled. The relationship
                        \\(V(\\mu) = \\mu^p\\) for different powers \\(p\\) yields the Tweedie family,
                        which includes Normal (\\(p = 0\\)), Poisson (\\(p = 1\\)), Gamma (\\(p = 2\\)),
                        and Inverse Gaussian (\\(p = 3\\)) as special cases.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'For the Negative Binomial distribution with known \\(r\\) and PMF \\(f(y) = \\binom{y+r-1}{y} p^r (1-p)^y\\) for \\(y = 0, 1, 2, \\ldots\\), write this in exponential family form and compute \\(E[Y]\\) and \\(\\text{Var}(Y)\\) using the cumulant function.',
                    hint: 'Set \\(\\theta = \\ln(1-p)\\) and identify \\(\\kappa(\\theta)\\). Then differentiate.',
                    solution: 'Write \\(f(y) = \\binom{y+r-1}{y} \\exp[y \\ln(1-p) + r \\ln p]\\). Setting \\(\\theta = \\ln(1-p)\\) (so \\(1-p = e^\\theta\\) and \\(p = 1 - e^\\theta\\)), we get \\(\\kappa(\\theta) = -r \\ln(1 - e^\\theta) = -r \\ln p\\). Then \\(\\kappa\'(\\theta) = r e^\\theta / (1 - e^\\theta) = r(1-p)/p\\), which is \\(E[Y]\\). And \\(\\kappa\'\'(\\theta) = r e^\\theta / (1 - e^\\theta)^2 = r(1-p)/p^2\\), which is \\(\\text{Var}(Y)\\). The variance function is \\(V(\\mu) = \\mu + \\mu^2/r\\), showing that the variance exceeds the mean (overdispersion relative to Poisson).'
                },
                {
                    question: 'Prove that \\(\\kappa(\\theta)\\) is a convex function. What does this imply about the relationship between \\(\\theta\\) and \\(\\mu = \\kappa\'(\\theta)\\)?',
                    hint: 'Use the fact that \\(\\kappa\'\'(\\theta) = \\text{Var}(Y)\\) and that variance is non-negative.',
                    solution: 'From Theorem 4.3, \\(\\kappa\'\'(\\theta) = \\text{Var}(Y) \\ge 0\\), with equality only in the degenerate case where \\(Y\\) is a constant. For non-degenerate distributions, \\(\\kappa\'\'(\\theta) > 0\\), so \\(\\kappa\\) is strictly convex. Strict convexity implies that \\(\\kappa\'(\\theta) = \\mu\\) is a strictly increasing function of \\(\\theta\\), so the mapping \\(\\theta \\mapsto \\mu\\) is one-to-one. This guarantees that we can reparameterize from \\(\\theta\\) to \\(\\mu\\) and back, which is essential for defining link functions and the mean parameterization of GLMs.'
                }
            ]
        },

        // ============================================================
        // Section 4: Link Functions: Connecting Mean to Predictors
        // ============================================================
        {
            id: 'ch04-sec04',
            title: 'Link Functions: Connecting Mean to Predictors',
            content: `
                <h2>Link Functions: Connecting Mean to Predictors</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Need for Link Functions</div>
                    <div class="env-body">
                        <p>In ordinary linear regression, we model \\(E[Y] = \\mathbf{x}^\\top \\boldsymbol{\\beta}\\)
                        directly. But when \\(Y\\) is binary (0/1) or a count (non-negative integer),
                        the mean \\(\\mu\\) is restricted to a specific range: \\(\\mu \\in (0,1)\\) for binary data,
                        \\(\\mu > 0\\) for counts. The linear predictor \\(\\eta = \\mathbf{x}^\\top \\boldsymbol{\\beta}\\),
                        however, can take any value in \\(\\mathbb{R}\\). A <strong>link function</strong>
                        bridges this gap by mapping \\(\\mu\\) to the unrestricted real line.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.5 (Link Function)</div>
                    <div class="env-body">
                        <p>A <strong>link function</strong> \\(g\\) is a monotone, differentiable function
                        that relates the mean \\(\\mu = E[Y]\\) to the linear predictor
                        \\(\\eta = \\mathbf{x}^\\top \\boldsymbol{\\beta}\\):</p>
                        \\[
                            g(\\mu) = \\eta = \\mathbf{x}^\\top \\boldsymbol{\\beta}.
                        \\]
                        <p>Equivalently, \\(\\mu = g^{-1}(\\eta)\\), where \\(g^{-1}\\) is the
                        <strong>inverse link</strong> (also called the <strong>mean function</strong>).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.6 (Common Link Functions)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #30363d;">
                                    <th style="text-align:left;padding:4px 8px;">Name</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(g(\\mu)\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">\\(g^{-1}(\\eta)\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">Domain of \\(\\mu\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">Common Use</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Identity</td>
                                    <td style="padding:4px 8px;">\\(\\mu\\)</td>
                                    <td style="padding:4px 8px;">\\(\\eta\\)</td>
                                    <td style="padding:4px 8px;">\\(\\mathbb{R}\\)</td>
                                    <td style="padding:4px 8px;">Normal</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Log</td>
                                    <td style="padding:4px 8px;">\\(\\ln\\mu\\)</td>
                                    <td style="padding:4px 8px;">\\(e^\\eta\\)</td>
                                    <td style="padding:4px 8px;">\\((0, \\infty)\\)</td>
                                    <td style="padding:4px 8px;">Poisson, Gamma</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Logit</td>
                                    <td style="padding:4px 8px;">\\(\\ln\\frac{\\mu}{1-\\mu}\\)</td>
                                    <td style="padding:4px 8px;">\\(\\frac{e^\\eta}{1+e^\\eta}\\)</td>
                                    <td style="padding:4px 8px;">\\((0,1)\\)</td>
                                    <td style="padding:4px 8px;">Bernoulli, Binomial</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Probit</td>
                                    <td style="padding:4px 8px;">\\(\\Phi^{-1}(\\mu)\\)</td>
                                    <td style="padding:4px 8px;">\\(\\Phi(\\eta)\\)</td>
                                    <td style="padding:4px 8px;">\\((0,1)\\)</td>
                                    <td style="padding:4px 8px;">Binary (latent normal)</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">Complementary log-log</td>
                                    <td style="padding:4px 8px;">\\(\\ln(-\\ln(1-\\mu))\\)</td>
                                    <td style="padding:4px 8px;">\\(1-e^{-e^\\eta}\\)</td>
                                    <td style="padding:4px 8px;">\\((0,1)\\)</td>
                                    <td style="padding:4px 8px;">Binary (extreme value)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Choosing a Link)</div>
                    <div class="env-body">
                        <p>The choice of link function determines how the linear predictor maps to the mean.
                        Different links can lead to different interpretations of the regression coefficients:</p>
                        <ul>
                            <li><strong>Identity link:</strong> \\(\\beta_j\\) represents the additive change in \\(\\mu\\)
                            per unit increase in \\(x_j\\).</li>
                            <li><strong>Log link:</strong> \\(\\beta_j\\) represents the multiplicative change;
                            \\(e^{\\beta_j}\\) is the relative rate or ratio.</li>
                            <li><strong>Logit link:</strong> \\(\\beta_j\\) represents the change in log-odds;
                            \\(e^{\\beta_j}\\) is the odds ratio.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.7 (Logit vs Probit for Binary Data)</div>
                    <div class="env-body">
                        <p>For binary outcomes, both logit and probit links map \\((0,1)\\) to \\(\\mathbb{R}\\).
                        The key difference is the tail behavior:</p>
                        <ul>
                            <li>The <strong>logistic</strong> distribution has heavier tails than the normal,
                            so the logit curve approaches 0 and 1 more slowly.</li>
                            <li>In practice, logit and probit give very similar fitted probabilities for
                            moderate values of \\(\\eta\\), and differ mainly in the tails.</li>
                            <li>Logit is often preferred because \\(e^{\\beta_j}\\) has a direct interpretation
                            as an odds ratio.</li>
                        </ul>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch04-link-function-gallery',
                    title: 'Link Function Gallery',
                    description: 'Compare five link functions: identity, log, logit, probit, and complementary log-log. Toggle each on/off and see how they map mu to eta.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 60, originX: 280, originY: 200
                        });

                        var showIdentity = true;
                        var showLog = true;
                        var showLogit = true;
                        var showProbit = true;
                        var showCloglog = true;

                        // Probit: inverse normal CDF approximation
                        function probit(mu) {
                            // Rational approximation of Phi^{-1}(p) for p in (0,1)
                            if (mu <= 0.0001 || mu >= 0.9999) return NaN;
                            // Use a simple Newton approach from normalCDF
                            var lo = -5, hi = 5;
                            for (var iter = 0; iter < 50; iter++) {
                                var mid = (lo + hi) / 2;
                                var cdfVal = VizEngine.normalCDF(mid);
                                if (cdfVal < mu) lo = mid;
                                else hi = mid;
                            }
                            return (lo + hi) / 2;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.screenText('g(mu): Link Functions', viz.width / 2, 15, viz.colors.white, 14, 'center');
                            viz.screenText('mu', viz.width - 15, viz.originY + 18, viz.colors.text, 12, 'right');
                            viz.screenText('eta = g(mu)', viz.originX + 8, 12, viz.colors.text, 12, 'left');

                            // Identity: g(mu) = mu, defined for all mu
                            if (showIdentity) {
                                viz.drawFunction(function(mu) { return mu; }, -4, 4, viz.colors.white, 2);
                            }

                            // Log: g(mu) = ln(mu), mu > 0
                            if (showLog) {
                                viz.drawFunction(function(mu) { return Math.log(mu); }, 0.01, 4, viz.colors.green, 2);
                            }

                            // Logit: g(mu) = ln(mu/(1-mu)), mu in (0,1)
                            if (showLogit) {
                                viz.drawFunction(function(mu) {
                                    if (mu <= 0.001 || mu >= 0.999) return NaN;
                                    return Math.log(mu / (1 - mu));
                                }, 0.001, 0.999, viz.colors.blue, 2, 300);
                            }

                            // Probit: g(mu) = Phi^{-1}(mu), mu in (0,1)
                            if (showProbit) {
                                viz.drawFunction(function(mu) {
                                    return probit(mu);
                                }, 0.005, 0.995, viz.colors.orange, 2, 300);
                            }

                            // Complementary log-log: g(mu) = ln(-ln(1-mu)), mu in (0,1)
                            if (showCloglog) {
                                viz.drawFunction(function(mu) {
                                    if (mu <= 0.001 || mu >= 0.999) return NaN;
                                    return Math.log(-Math.log(1 - mu));
                                }, 0.001, 0.999, viz.colors.purple, 2, 300);
                            }

                            // Legend
                            var legendX = 15, legendY = viz.height - 90;
                            var legendItems = [
                                { label: 'Identity', color: viz.colors.white, show: showIdentity },
                                { label: 'Log', color: viz.colors.green, show: showLog },
                                { label: 'Logit', color: viz.colors.blue, show: showLogit },
                                { label: 'Probit', color: viz.colors.orange, show: showProbit },
                                { label: 'Cloglog', color: viz.colors.purple, show: showCloglog }
                            ];
                            for (var i = 0; i < legendItems.length; i++) {
                                var item = legendItems[i];
                                var ly = legendY + i * 16;
                                var ctx = viz.ctx;
                                ctx.strokeStyle = item.show ? item.color : '#333';
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(legendX, ly);
                                ctx.lineTo(legendX + 20, ly);
                                ctx.stroke();
                                viz.screenText(item.label, legendX + 25, ly, item.show ? item.color : '#555', 11, 'left', 'middle');
                            }
                        }

                        draw();

                        VizEngine.createButton(controls, 'Toggle Identity', function() {
                            showIdentity = !showIdentity; draw();
                        });
                        VizEngine.createButton(controls, 'Toggle Log', function() {
                            showLog = !showLog; draw();
                        });
                        VizEngine.createButton(controls, 'Toggle Logit', function() {
                            showLogit = !showLogit; draw();
                        });
                        VizEngine.createButton(controls, 'Toggle Probit', function() {
                            showProbit = !showProbit; draw();
                        });
                        VizEngine.createButton(controls, 'Toggle Cloglog', function() {
                            showCloglog = !showCloglog; draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that the logit function \\(g(\\mu) = \\ln(\\mu/(1-\\mu))\\) maps \\((0,1) \\to \\mathbb{R}\\), and find its inverse. Show that the derivative satisfies \\(g\'(\\mu) = 1/[\\mu(1-\\mu)]\\).',
                    hint: 'For the inverse, solve \\(\\eta = \\ln(\\mu/(1-\\mu))\\) for \\(\\mu\\). For the derivative, use the quotient rule or logarithmic differentiation.',
                    solution: 'As \\(\\mu \\to 0^+\\), \\(\\mu/(1-\\mu) \\to 0^+\\) so \\(g(\\mu) \\to -\\infty\\). As \\(\\mu \\to 1^-\\), \\(\\mu/(1-\\mu) \\to +\\infty\\) so \\(g(\\mu) \\to +\\infty\\). The function is continuous and strictly increasing on \\((0,1)\\), so it maps onto \\(\\mathbb{R}\\). For the inverse: \\(e^\\eta = \\mu/(1-\\mu)\\) gives \\(\\mu = e^\\eta/(1+e^\\eta) = 1/(1+e^{-\\eta})\\), the logistic function. For the derivative: \\(g(\\mu) = \\ln \\mu - \\ln(1-\\mu)\\), so \\(g\'(\\mu) = 1/\\mu + 1/(1-\\mu) = 1/[\\mu(1-\\mu)]\\). Note that \\(g\'(\\mu) = 1/V(\\mu)\\) where \\(V(\\mu) = \\mu(1-\\mu)\\) is the Bernoulli variance function; this is not a coincidence, as we will see when discussing canonical links.'
                },
                {
                    question: 'Suppose you have binary data where roughly 1% of observations are positive events (a rare event). Compare the logit, probit, and complementary log-log links near \\(\\mu = 0.01\\). Which link gives the largest \\(|g(\\mu)|\\)?',
                    hint: 'Compute \\(g(0.01)\\) for each link function.',
                    solution: 'Logit: \\(g(0.01) = \\ln(0.01/0.99) = \\ln(0.01010\\ldots) \\approx -4.595\\). Probit: \\(g(0.01) = \\Phi^{-1}(0.01) \\approx -2.326\\). Cloglog: \\(g(0.01) = \\ln(-\\ln(0.99)) = \\ln(0.01005) \\approx -4.600\\). So the logit and cloglog give nearly identical values (both around \\(-4.6\\)), while the probit gives a much less extreme value (\\(-2.3\\)). The logistic and Gumbel distributions (underlying logit and cloglog) have heavier tails than the normal (underlying probit). For rare events, the cloglog link is often preferred because it is asymmetric: \\(g(\\mu) \\approx \\ln \\mu\\) for small \\(\\mu\\), giving a natural log-linear interpretation of rare event probabilities.'
                },
                {
                    question: 'The reciprocal (inverse) link is \\(g(\\mu) = 1/\\mu\\). For which exponential family distribution is this the canonical link? What is the domain of \\(\\mu\\)?',
                    hint: 'Think about which distribution has canonical parameter \\(\\theta\\) related to \\(\\mu\\) by \\(\\theta = 1/\\mu\\) (up to sign).',
                    solution: 'The Gamma distribution (with known shape \\(\\alpha\\)) has density in exponential family form with \\(\\theta = -\\beta = -\\alpha/\\mu\\). Thus \\(\\mu = \\kappa\'(\\theta) = -\\alpha/\\theta\\) and the canonical link is \\(g(\\mu) = 1/\\mu\\) (the reciprocal link), with domain \\(\\mu > 0\\). This is the default link in many software packages for Gamma regression. However, in practice, the log link is often preferred for Gamma regression because it ensures positivity of fitted means and has a more natural multiplicative interpretation.'
                }
            ]
        },

        // ============================================================
        // Section 5: Canonical vs Non-Canonical Links
        // ============================================================
        {
            id: 'ch04-sec05',
            title: 'Canonical vs Non-Canonical Links',
            content: `
                <h2>Canonical vs Non-Canonical Links</h2>

                <div class="env-block intuition">
                    <div class="env-title">What Makes a Link "Canonical"?</div>
                    <div class="env-body">
                        <p>Among all possible link functions, there is a distinguished one for each
                        exponential family: the <strong>canonical link</strong>, which directly connects
                        the linear predictor to the natural parameter. Using the canonical link
                        yields elegant mathematical properties that simplify estimation and inference.
                        However, practical considerations sometimes favor non-canonical links.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.7 (Canonical Link Function)</div>
                    <div class="env-body">
                        <p>The <strong>canonical link</strong> is the function \\(g\\) such that
                        \\(g(\\mu) = \\theta\\), the natural parameter. Since \\(\\mu = \\kappa'(\\theta)\\),
                        the canonical link is \\(g = (\\kappa')^{-1}\\), the inverse of the mean function.</p>
                        <p>When the canonical link is used, the linear predictor equals the natural parameter:
                        \\(\\eta = \\theta = \\mathbf{x}^\\top \\boldsymbol{\\beta}\\).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.8 (Canonical Links for Standard Distributions)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #30363d;">
                                    <th style="text-align:left;padding:4px 8px;">Distribution</th>
                                    <th style="text-align:left;padding:4px 8px;">Canonical Link \\(g(\\mu)\\)</th>
                                    <th style="text-align:left;padding:4px 8px;">Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Normal</td>
                                    <td style="padding:4px 8px;">\\(\\mu\\)</td>
                                    <td style="padding:4px 8px;">Identity</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Bernoulli</td>
                                    <td style="padding:4px 8px;">\\(\\ln(\\mu/(1-\\mu))\\)</td>
                                    <td style="padding:4px 8px;">Logit</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Poisson</td>
                                    <td style="padding:4px 8px;">\\(\\ln \\mu\\)</td>
                                    <td style="padding:4px 8px;">Log</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Gamma</td>
                                    <td style="padding:4px 8px;">\\(1/\\mu\\)</td>
                                    <td style="padding:4px 8px;">Reciprocal</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">Inverse Gaussian</td>
                                    <td style="padding:4px 8px;">\\(1/\\mu^2\\)</td>
                                    <td style="padding:4px 8px;">Inverse square</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 4.5 (Score Equations Under Canonical Link)</div>
                    <div class="env-body">
                        <p>When the canonical link \\(g(\\mu) = \\theta\\) is used, the score equations for
                        the GLM take the simplified form</p>
                        \\[
                            \\mathbf{X}^\\top \\mathbf{y} = \\mathbf{X}^\\top \\hat{\\boldsymbol{\\mu}}
                        \\]
                        <p>where \\(\\hat{\\boldsymbol{\\mu}} = (\\hat{\\mu}_1, \\ldots, \\hat{\\mu}_n)^\\top\\)
                        is the vector of fitted means. That is, the sufficient statistic
                        \\(\\mathbf{X}^\\top \\mathbf{y}\\) is equated to its expected value under the model.</p>
                    </div>
                </div>

                <div class="env-block proof">
                    <div class="env-title">Proof</div>
                    <div class="env-body">
                        <p>The log-likelihood for independent observations is</p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^n \\bigl[\\theta_i y_i - \\kappa(\\theta_i) + \\ln a(y_i)\\bigr].
                        \\]
                        <p>Under the canonical link, \\(\\theta_i = \\eta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\), so</p>
                        \\[
                            \\frac{\\partial \\ell}{\\partial \\beta_j}
                            = \\sum_{i=1}^n \\bigl[y_i - \\kappa'(\\theta_i)\\bigr]\\, x_{ij}
                            = \\sum_{i=1}^n (y_i - \\mu_i)\\, x_{ij}.
                        \\]
                        <p>Setting this to zero gives \\(\\sum_i x_{ij} y_i = \\sum_i x_{ij} \\hat{\\mu}_i\\)
                        for each \\(j\\), which in matrix form is \\(\\mathbf{X}^\\top \\mathbf{y} = \\mathbf{X}^\\top \\hat{\\boldsymbol{\\mu}}\\).</p>
                        <div class="qed">&#8718;</div>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Consequences of the Canonical Link)</div>
                    <div class="env-body">
                        <p>The simplified score equations under the canonical link have several important consequences:</p>
                        <ul>
                            <li><strong>Unique MLE existence:</strong> The log-likelihood is concave in \\(\\boldsymbol{\\beta}\\)
                            (since \\(\\kappa\\) is convex), guaranteeing a unique maximum when it exists.</li>
                            <li><strong>No iteration needed for certain special cases:</strong> For normal linear models,
                            the canonical link gives the usual normal equations, which have a closed-form solution.</li>
                            <li><strong>Information matrix simplification:</strong> The expected and observed Fisher
                            information matrices coincide.</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Non-Canonical Links in Practice</div>
                    <div class="env-body">
                        <p>Despite the mathematical elegance of canonical links, practitioners sometimes
                        prefer non-canonical alternatives:</p>
                        <ul>
                            <li><strong>Gamma regression:</strong> The log link (instead of the canonical reciprocal link)
                            is often used because it ensures \\(\\hat{\\mu} > 0\\) and gives multiplicative models.</li>
                            <li><strong>Binary data:</strong> The probit or complementary log-log link may be
                            preferred over logit when the latent variable interpretation or asymmetric tail
                            behavior is scientifically appropriate.</li>
                        </ul>
                        <p>With non-canonical links, the log-likelihood may not be globally concave, and the
                        score equations do not simplify as cleanly. However, IRLS still converges reliably
                        in most cases.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'ch04-canonical-link-score',
                    title: 'Canonical Link Simplifies Score Equations',
                    description: 'Visualize the log-likelihood surface and score equations for Poisson regression with canonical (log) vs non-canonical (identity) link. Notice how the canonical link yields a concave log-likelihood.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400, scale: 1, originX: 0, originY: 0
                        });

                        var useCanonical = true;
                        // Simple data: x = [1,2,3,4,5], y = [1,3,2,6,5]
                        var xData = [1, 2, 3, 4, 5];
                        var yData = [1, 3, 2, 6, 5];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width;
                            var H = viz.height;

                            // Title
                            var linkName = useCanonical ? 'Canonical (Log) Link' : 'Non-Canonical (Identity) Link';
                            viz.screenText('Poisson Log-Likelihood: ' + linkName, W / 2, 18, viz.colors.white, 14, 'center');

                            // Plot region
                            var plotL = 70, plotR = W - 30, plotT = 45, plotB = H - 60;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            // Parameter range for beta0 and beta1
                            var b0Min, b0Max, b1Min, b1Max;
                            if (useCanonical) {
                                b0Min = -1; b0Max = 1.5;
                                b1Min = -0.2; b1Max = 0.8;
                            } else {
                                b0Min = -2; b0Max = 3;
                                b1Min = -0.5; b1Max = 2;
                            }

                            // Compute log-likelihood on a grid
                            var gridN = 80;
                            var llGrid = [];
                            var llMin = Infinity, llMax = -Infinity;

                            for (var gi = 0; gi < gridN; gi++) {
                                llGrid[gi] = [];
                                var b0 = b0Min + (b0Max - b0Min) * gi / (gridN - 1);
                                for (var gj = 0; gj < gridN; gj++) {
                                    var b1 = b1Min + (b1Max - b1Min) * gj / (gridN - 1);
                                    var ll = 0;
                                    var valid = true;
                                    for (var k = 0; k < xData.length; k++) {
                                        var eta = b0 + b1 * xData[k];
                                        var mu;
                                        if (useCanonical) {
                                            mu = Math.exp(eta);
                                        } else {
                                            mu = eta;
                                            if (mu <= 0) { valid = false; break; }
                                        }
                                        ll += yData[k] * Math.log(mu) - mu - VizEngine.lgamma(yData[k] + 1);
                                    }
                                    if (!valid || !isFinite(ll)) {
                                        llGrid[gi][gj] = -1e10;
                                    } else {
                                        llGrid[gi][gj] = ll;
                                        if (ll < llMin) llMin = ll;
                                        if (ll > llMax) llMax = ll;
                                    }
                                }
                            }

                            // Draw as heatmap
                            var cellW = plotW / gridN;
                            var cellH = plotH / gridN;
                            for (var gi = 0; gi < gridN; gi++) {
                                for (var gj = 0; gj < gridN; gj++) {
                                    var val = llGrid[gi][gj];
                                    if (val < llMin + 0.01) {
                                        ctx.fillStyle = '#0c0c20';
                                    } else {
                                        var t = (val - llMin) / (llMax - llMin);
                                        t = Math.pow(t, 0.5); // gamma correction for visibility
                                        var r = Math.round(20 + t * 60);
                                        var g = Math.round(20 + t * 180);
                                        var b = Math.round(80 + t * 175);
                                        ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                                    }
                                    ctx.fillRect(plotL + gi * cellW, plotT + (gridN - 1 - gj) * cellH, cellW + 1, cellH + 1);
                                }
                            }

                            // Draw contour lines
                            ctx.strokeStyle = viz.colors.white + '44';
                            ctx.lineWidth = 0.5;
                            var nContours = 10;
                            for (var ci = 1; ci <= nContours; ci++) {
                                var level = llMax - (llMax - llMin) * (ci / (nContours + 1));
                                // simple threshold based contour
                                for (var gi = 0; gi < gridN - 1; gi++) {
                                    for (var gj = 0; gj < gridN - 1; gj++) {
                                        var v00 = llGrid[gi][gj], v10 = llGrid[gi+1][gj];
                                        var v01 = llGrid[gi][gj+1], v11 = llGrid[gi+1][gj+1];
                                        var above00 = v00 >= level, above10 = v10 >= level;
                                        var above01 = v01 >= level, above11 = v11 >= level;
                                        var count = (above00 ? 1 : 0) + (above10 ? 1 : 0) + (above01 ? 1 : 0) + (above11 ? 1 : 0);
                                        if (count > 0 && count < 4) {
                                            var cx = plotL + (gi + 0.5) * cellW;
                                            var cy = plotT + (gridN - 1 - gj - 0.5) * cellH;
                                            ctx.beginPath();
                                            ctx.arc(cx, cy, 0.5, 0, Math.PI * 2);
                                            ctx.stroke();
                                        }
                                    }
                                }
                            }

                            // Find MLE (grid search)
                            var bestI = 0, bestJ = 0, bestLL = -Infinity;
                            for (var gi = 0; gi < gridN; gi++) {
                                for (var gj = 0; gj < gridN; gj++) {
                                    if (llGrid[gi][gj] > bestLL) {
                                        bestLL = llGrid[gi][gj];
                                        bestI = gi; bestJ = gj;
                                    }
                                }
                            }
                            var mleX = plotL + bestI * cellW + cellW / 2;
                            var mleY = plotT + (gridN - 1 - bestJ) * cellH + cellH / 2;
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath();
                            ctx.arc(mleX, mleY, 5, 0, Math.PI * 2);
                            ctx.fill();
                            viz.screenText('MLE', mleX + 10, mleY - 8, viz.colors.red, 11, 'left');

                            var bestB0 = b0Min + (b0Max - b0Min) * bestI / (gridN - 1);
                            var bestB1 = b1Min + (b1Max - b1Min) * bestJ / (gridN - 1);
                            viz.screenText('b0=' + bestB0.toFixed(2) + ', b1=' + bestB1.toFixed(2), mleX + 10, mleY + 6, viz.colors.text, 9, 'left');

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotR, plotB);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotT);
                            ctx.lineTo(plotL, plotB);
                            ctx.stroke();

                            // Axis labels
                            viz.screenText('beta_0', (plotL + plotR) / 2, plotB + 20, viz.colors.text, 12, 'center');
                            ctx.save();
                            ctx.translate(15, (plotT + plotB) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('beta_1', 0, 0);
                            ctx.restore();

                            // Tick labels
                            viz.screenText(b0Min.toFixed(1), plotL, plotB + 10, viz.colors.text, 9, 'center');
                            viz.screenText(b0Max.toFixed(1), plotR, plotB + 10, viz.colors.text, 9, 'center');
                            viz.screenText(b1Min.toFixed(1), plotL - 8, plotB, viz.colors.text, 9, 'right', 'middle');
                            viz.screenText(b1Max.toFixed(1), plotL - 8, plotT, viz.colors.text, 9, 'right', 'middle');

                            // Info text
                            if (useCanonical) {
                                viz.screenText('Concave surface, unique global maximum', W / 2, H - 18, viz.colors.teal, 11, 'center');
                                viz.screenText('Score: X^T y = X^T mu_hat', W / 2, H - 5, viz.colors.teal, 10, 'center');
                            } else {
                                viz.screenText('Non-concave region where mu = b0+b1*x <= 0', W / 2, H - 18, viz.colors.yellow, 11, 'center');
                                viz.screenText('Boundary constraint complicates optimization', W / 2, H - 5, viz.colors.yellow, 10, 'center');
                            }
                        }

                        draw();

                        VizEngine.createButton(controls, 'Canonical (Log) Link', function() {
                            useCanonical = true; draw();
                        });
                        VizEngine.createButton(controls, 'Non-Canonical (Identity) Link', function() {
                            useCanonical = false; draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that for the Bernoulli distribution, the canonical link (logit) yields the score equation \\(\\sum_i x_{ij}(y_i - \\hat{p}_i) = 0\\). Interpret this equation when \\(x_{ij} = 1\\) for all \\(i\\) (the intercept term).',
                    hint: 'Apply Theorem 4.5 directly. For the intercept case, what does the equation say about the sum of observed outcomes vs fitted probabilities?',
                    solution: 'From Theorem 4.5, with the canonical link \\(\\theta_i = \\eta_i\\), the score equation for coefficient \\(\\beta_j\\) is \\(\\sum_i x_{ij} y_i = \\sum_i x_{ij} \\hat{\\mu}_i\\). Since \\(\\hat{\\mu}_i = \\hat{p}_i\\) for Bernoulli, this gives \\(\\sum_i x_{ij}(y_i - \\hat{p}_i) = 0\\). For the intercept (\\(x_{ij} = 1\\) for all \\(i\\)), this becomes \\(\\sum_i y_i = \\sum_i \\hat{p}_i\\), i.e., the total number of successes equals the sum of fitted probabilities. This is a reassuring property: the model correctly predicts the overall event rate. More generally, for any covariate \\(x_j\\), the weighted "total" of observations equals the weighted total of fitted values.'
                },
                {
                    question: 'Explain why the log-likelihood of a GLM with canonical link is globally concave in \\(\\boldsymbol{\\beta}\\), while with a non-canonical link it may not be. What practical consequence does this have for numerical optimization?',
                    hint: 'Think about the Hessian matrix. Under the canonical link, \\(\\theta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\), so the negative Hessian involves \\(\\kappa\'\'(\\theta_i) > 0\\).',
                    solution: 'Under the canonical link, \\(\\ell(\\boldsymbol{\\beta}) = \\sum_i [y_i \\mathbf{x}_i^\\top \\boldsymbol{\\beta} - \\kappa(\\mathbf{x}_i^\\top \\boldsymbol{\\beta}) + \\ln a(y_i)]\\). The Hessian is \\(-\\sum_i \\kappa\'\'(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\, \\mathbf{x}_i \\mathbf{x}_i^\\top = -\\mathbf{X}^\\top \\mathbf{W} \\mathbf{X}\\), where \\(\\mathbf{W} = \\text{diag}(\\kappa\'\'(\\theta_i))\\) has strictly positive diagonal entries (since \\(\\kappa\'\'(\\theta) = \\text{Var}(Y) > 0\\)). Thus the Hessian is negative semi-definite (negative definite if \\(\\mathbf{X}\\) has full rank), making \\(\\ell\\) concave. With a non-canonical link, the chain rule introduces additional terms involving \\(g\'\\), and concavity is not guaranteed. Practically, this means Newton-Raphson or IRLS with a canonical link always converges to the unique global maximum (if it exists), while with non-canonical links, convergence may require careful initialization and may find only local optima.'
                }
            ]
        },

        // ============================================================
        // Section 6: Building Blocks of a GLM
        // ============================================================
        {
            id: 'ch04-sec06',
            title: 'Building Blocks of a GLM',
            content: `
                <h2>Building Blocks of a GLM</h2>

                <div class="env-block intuition">
                    <div class="env-title">Putting It All Together</div>
                    <div class="env-body">
                        <p>We now have all the ingredients to formally define a generalized linear model.
                        A GLM is built from three components: a <em>random component</em> (the response distribution),
                        a <em>systematic component</em> (the linear predictor), and a <em>link function</em>
                        connecting them. This framework, introduced by Nelder and Wedderburn (1972),
                        unifies a remarkable range of regression models.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.8 (Generalized Linear Model)</div>
                    <div class="env-body">
                        <p>A <strong>generalized linear model (GLM)</strong> consists of three components:</p>
                        <ol>
                            <li><strong>Random component:</strong> The response \\(Y_i\\) follows an exponential
                            family distribution with mean \\(\\mu_i = E[Y_i]\\).</li>
                            <li><strong>Systematic component:</strong> The linear predictor
                            \\(\\eta_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta} = \\beta_0 + \\beta_1 x_{i1} + \\cdots + \\beta_p x_{ip}\\).</li>
                            <li><strong>Link function:</strong> A monotone differentiable function \\(g\\) such that
                            \\(g(\\mu_i) = \\eta_i\\).</li>
                        </ol>
                        <p>The observations \\(Y_1, \\ldots, Y_n\\) are assumed independent (conditional on covariates).</p>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.9 (Classical Models as GLMs)</div>
                    <div class="env-body">
                        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
                            <thead>
                                <tr style="border-bottom:2px solid #30363d;">
                                    <th style="text-align:left;padding:4px 8px;">Model</th>
                                    <th style="text-align:left;padding:4px 8px;">Random</th>
                                    <th style="text-align:left;padding:4px 8px;">Link</th>
                                    <th style="text-align:left;padding:4px 8px;">Variance Function</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Linear regression</td>
                                    <td style="padding:4px 8px;">Normal</td>
                                    <td style="padding:4px 8px;">Identity</td>
                                    <td style="padding:4px 8px;">\\(V(\\mu) = 1\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Logistic regression</td>
                                    <td style="padding:4px 8px;">Bernoulli</td>
                                    <td style="padding:4px 8px;">Logit</td>
                                    <td style="padding:4px 8px;">\\(V(\\mu) = \\mu(1-\\mu)\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Probit regression</td>
                                    <td style="padding:4px 8px;">Bernoulli</td>
                                    <td style="padding:4px 8px;">Probit</td>
                                    <td style="padding:4px 8px;">\\(V(\\mu) = \\mu(1-\\mu)\\)</td>
                                </tr>
                                <tr style="border-bottom:1px solid #21262d;">
                                    <td style="padding:4px 8px;">Poisson regression</td>
                                    <td style="padding:4px 8px;">Poisson</td>
                                    <td style="padding:4px 8px;">Log</td>
                                    <td style="padding:4px 8px;">\\(V(\\mu) = \\mu\\)</td>
                                </tr>
                                <tr>
                                    <td style="padding:4px 8px;">Gamma regression</td>
                                    <td style="padding:4px 8px;">Gamma</td>
                                    <td style="padding:4px 8px;">Log or reciprocal</td>
                                    <td style="padding:4px 8px;">\\(V(\\mu) = \\mu^2\\)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Theorem 4.6 (GLM Log-Likelihood)</div>
                    <div class="env-body">
                        <p>For a GLM with independent observations \\(y_1, \\ldots, y_n\\), the log-likelihood is</p>
                        \\[
                            \\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^n
                            \\left[\\frac{y_i \\theta_i - \\kappa(\\theta_i)}{\\phi} + c(y_i, \\phi)\\right]
                        \\]
                        <p>where \\(\\theta_i = \\theta(\\mu_i)\\), \\(\\mu_i = g^{-1}(\\mathbf{x}_i^\\top \\boldsymbol{\\beta})\\),
                        and \\(c(y_i, \\phi)\\) collects terms not involving \\(\\boldsymbol{\\beta}\\).</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition 4.9 (Deviance)</div>
                    <div class="env-body">
                        <p>The <strong>deviance</strong> of a GLM is twice the difference between the
                        log-likelihood of the saturated model and the fitted model:</p>
                        \\[
                            D = 2 \\sum_{i=1}^n \\bigl[y_i(\\tilde{\\theta}_i - \\hat{\\theta}_i)
                            - \\kappa(\\tilde{\\theta}_i) + \\kappa(\\hat{\\theta}_i)\\bigr]
                        \\]
                        <p>where \\(\\tilde{\\theta}_i\\) corresponds to \\(\\tilde{\\mu}_i = y_i\\) (the saturated model)
                        and \\(\\hat{\\theta}_i\\) corresponds to the fitted means \\(\\hat{\\mu}_i\\).
                        The deviance plays a role analogous to the residual sum of squares in normal
                        linear models.</p>
                    </div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Remark (Looking Ahead)</div>
                    <div class="env-body">
                        <p>The machinery developed in this chapter forms the foundation for everything
                        that follows in Part B of this course:</p>
                        <ul>
                            <li><strong>Chapter 5:</strong> We derive the IRLS algorithm for fitting GLMs and
                            develop inference procedures (Wald, score, and likelihood ratio tests).</li>
                            <li><strong>Chapter 6:</strong> Logistic regression applies the GLM framework
                            with Bernoulli distribution and logit link.</li>
                            <li><strong>Chapter 7:</strong> Poisson regression and extensions (negative binomial,
                            zero-inflation) use the exponential family with log link.</li>
                            <li><strong>Chapter 8:</strong> Quasi-likelihood relaxes the full distributional
                            assumption, keeping only the mean-variance relationship \\(\\text{Var}(Y) = \\phi V(\\mu)\\).</li>
                        </ul>
                    </div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example 4.10 (Specifying a GLM in Practice)</div>
                    <div class="env-body">
                        <p>Suppose we want to model the number of insurance claims \\(Y_i\\) as a function of
                        driver age \\(x_i\\). We specify:</p>
                        <ol>
                            <li><strong>Random:</strong> \\(Y_i \\sim \\text{Poisson}(\\mu_i)\\) (counts are non-negative
                            integers, variance proportional to mean).</li>
                            <li><strong>Systematic:</strong> \\(\\eta_i = \\beta_0 + \\beta_1 x_i\\).</li>
                            <li><strong>Link:</strong> \\(g(\\mu) = \\ln \\mu\\) (the canonical log link, ensuring
                            \\(\\mu_i = e^{\\beta_0 + \\beta_1 x_i} > 0\\)).</li>
                        </ol>
                        <p>The coefficient \\(\\beta_1\\) represents the change in \\(\\ln \\mu\\) per unit increase
                        in age. Equivalently, \\(e^{\\beta_1}\\) is the multiplicative change in the expected
                        number of claims per additional year of age.</p>
                    </div>
                </div>
            `,
            visualizations: [],
            exercises: [
                {
                    question: 'A researcher models patient length of hospital stay (a positive continuous variable with right-skewed distribution and variance that increases with the mean) using a GLM. What distribution and link function would you recommend? Justify each choice.',
                    hint: 'Think about which variance function matches "variance increases with the mean squared." Consider both the canonical and non-canonical links for this distribution.',
                    solution: 'Length of stay is positive and continuous, and the description suggests \\(\\text{Var}(Y) \\propto \\mu^2\\) (the coefficient of variation is roughly constant). This points to the Gamma distribution, whose variance function is \\(V(\\mu) = \\mu^2\\). For the link, we have two main choices: (1) The canonical reciprocal link \\(g(\\mu) = 1/\\mu\\), which ensures mathematical elegance but can produce negative fitted values in some configurations. (2) The log link \\(g(\\mu) = \\ln\\mu\\), which guarantees \\(\\hat{\\mu} > 0\\) and gives a natural multiplicative model: \\(E[Y] = e^{\\beta_0 + \\beta_1 x}\\), so each unit increase in \\(x\\) multiplies expected stay by \\(e^{\\beta_1}\\). The log link is generally preferred for interpretability and numerical stability, even though it is not the canonical link.'
                },
                {
                    question: 'Show that ordinary linear regression \\(Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i\\) with \\(\\varepsilon_i \\sim N(0, \\sigma^2)\\) is a GLM. Verify that the GLM score equations reduce to the normal equations \\(\\mathbf{X}^\\top \\mathbf{X} \\hat{\\boldsymbol{\\beta}} = \\mathbf{X}^\\top \\mathbf{y}\\).',
                    hint: 'Identify the three GLM components. Since the identity link is canonical for the Normal, apply Theorem 4.5.',
                    solution: 'The three components are: (1) Random: \\(Y_i \\sim N(\\mu_i, \\sigma^2)\\), an exponential family with \\(\\theta = \\mu/\\sigma^2\\) and \\(\\kappa(\\theta) = \\sigma^2 \\theta^2/2\\). (2) Systematic: \\(\\eta_i = \\beta_0 + \\beta_1 x_i = \\mathbf{x}_i^\\top \\boldsymbol{\\beta}\\). (3) Link: Identity, \\(g(\\mu) = \\mu\\), which is the canonical link since \\(\\theta = \\mu/\\sigma^2\\) is linear in \\(\\mu\\). By Theorem 4.5, the canonical link score equations are \\(\\mathbf{X}^\\top \\mathbf{y} = \\mathbf{X}^\\top \\hat{\\boldsymbol{\\mu}}\\). Since \\(\\hat{\\mu}_i = \\mathbf{x}_i^\\top \\hat{\\boldsymbol{\\beta}}\\) under the identity link, we get \\(\\mathbf{X}^\\top \\mathbf{y} = \\mathbf{X}^\\top \\mathbf{X} \\hat{\\boldsymbol{\\beta}}\\), which are the classical normal equations. Solving gives \\(\\hat{\\boldsymbol{\\beta}} = (\\mathbf{X}^\\top \\mathbf{X})^{-1} \\mathbf{X}^\\top \\mathbf{y}\\), the OLS estimator.'
                }
            ]
        }
    ]
});
