import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntegrationByParts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                定積分の計算で置換積分と双璧をなす強力な手法が<strong>部分積分</strong>（Integration by Parts）です。
                これは積の微分法則（ライプニッツ則とも呼ばれる）から直接導かれるものであり、「微分しやすい関数」と「積分しやすい関数」が掛け合わされているときに、積分の難易度を劇的に下げる特効薬として機能します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分積分の法則と証明</h2>

            <p>
                部分積分の公式は、単なる暗記用のテクニックではなく、微分法と積分法を繋ぐ定理（基本定理）のもうひとつの表現形態でもあります。
            </p>

            <ContentBox type="theorem" title="Theorem 11.3-1 (部分積分の定理)">
                <p>
                    2つの関数 <InlineMath math="f(x), g(x)" /> が閉区間 <InlineMath math="[a, b]" /> 上で <InlineMath math="C^1" /> 級（ともに微分可能であり、その導関数 <InlineMath math="f'(x), g'(x)" /> が連続）であるとする。
                </p>
                <p className="mt-4">
                    このとき、定積分に関して次の等式が成立する。
                </p>
                <BlockMath math="\begin{aligned} \int_a^b f(x) g'(x) dx &= \left[ f(x)g(x) \right]_a^b \\ &\quad - \int_a^b f'(x) g(x) dx \end{aligned}" />
                <p>
                    （ただし <InlineMath math="\left[ f(x)g(x) \right]_a^b = f(b)g(b) - f(a)g(a)" /> である）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f" /> と <InlineMath math="g" /> はともに微分可能であるから、2つの関数の積 <InlineMath math="f(x)g(x)" /> も微分可能であり、積の微分法則（Theorem 6.3-2 相当）から次が成り立つ。
                </p>
                <BlockMath math="\frac{d}{dx} \{ f(x)g(x) \} = f'(x)g(x) + f(x)g'(x)" />
                <p className="mt-4">
                    この等式は、右辺の関数 <InlineMath math="f'(x)g(x) + f(x)g'(x)" /> の<strong>原始関数の一つが <InlineMath math="f(x)g(x)" /> である</strong>ことを示している。
                </p>
                <p className="mt-4">
                    また仮定より、<InlineMath math="f, g, f', g'" /> はすべて連続であるため、それらの積空間での和である右辺の関数全体も連続関数であり、区間 <InlineMath math="[a, b]" /> 上でリーマン可積分である。<br />
                    したがって、両辺を <InlineMath math="a" /> から <InlineMath math="b" /> まで定積分し、右辺には積分の線形性（Proposition 9.3-1）を、左辺には微分積分学の基本定理（Theorem 9.4-2）を適用すると、
                </p>
                <BlockMath math="\begin{aligned} \int_a^b \frac{d}{dx} \{ f(x)g(x) \} dx &= \int_a^b f'(x)g(x) dx \\ &\quad + \int_a^b f(x)g'(x) dx \end{aligned}" />
                <BlockMath math="\begin{aligned} \left[ f(x)g(x) \right]_a^b &= \int_a^b f'(x)g(x) dx \\ &\quad + \int_a^b f(x)g'(x) dx \end{aligned}" />
                <p>
                    となる。<br />
                    移項して整理すれば、目的の式が得られる。
                </p>
                <BlockMath math="\begin{aligned} \int_a^b f(x)g'(x) dx &= \left[ f(x)g(x) \right]_a^b \\ &\quad - \int_a^b f'(x)g(x) dx \end{aligned}" />
                <p>
                    よって部分積分の公式が証明された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 11.3-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 11.3-1 (部分積分の計算)">
                <p><InlineMath math="\displaystyle \int_0^1xe^x\,dx" /> は、<InlineMath math="f = x" />、<InlineMath math="g' = e^x" /> として</p>
                <BlockMath math="[xe^x]_0^1 - \int_0^1e^x\,dx = e - (e - 1) = 1" />
                <p className="mt-2"><InlineMath math="\displaystyle \int_1^e\ln x\,dx" /> は、<InlineMath math="f = \ln x" />、<InlineMath math="g' = 1" /> として</p>
                <BlockMath math="[x\ln x]_1^e - \int_1^e1\,dx = e - (e - 1) = 1" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用例（1）：三角関数の漸化式（ウォリス積分）</h2>

            <p>
                部分積分の強さを実感できるのが、漸化式を用いた積分の計算です。積分を直接計算する代わりに、「自分自身の次数が少し下がったバージョン」で表現し直すことで、帰納的に解を求めるアプローチです。
            </p>

            <ContentBox type="proposition" title="Proposition 11.3-1 (ウォリス積分の漸化式（Wallis integrals）)">
                <p><InlineMath math="\displaystyle W_n = \int_0^{\pi/2}\sin^nx\,dx" /> (<InlineMath math="n = 0, 1, 2, \dots" />) とおくと、<InlineMath math="n \ge 2" /> のとき</p>
                <BlockMath math="W_n = \dfrac{n - 1}{n}W_{n-2}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <BlockMath math="W_n = \int_0^{\pi/2}\sin^{n-1}x\cdot\sin x\,dx" />
                <p>に部分積分（<InlineMath math="f = \sin^{n-1}x" />、<InlineMath math="g' = \sin x" />、<InlineMath math="g = -\cos x" />）を適用すると、</p>
                <BlockMath math="W_n = \left[-\sin^{n-1}x\cos x\right]_0^{\pi/2} + (n - 1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx" />
                <p className="mt-2">である。第1項は <InlineMath math="0" /> であり、<InlineMath math="\cos^2x = 1 - \sin^2x" /> により第2項は <InlineMath math="(n - 1)(W_{n-2} - W_n)" /> となる。したがって <InlineMath math="nW_n = (n - 1)W_{n-2}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 11.3-1 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 11.3-2 (ウォリス積分の値)">
                <p><InlineMath math="W_0 = \dfrac{\pi}{2}" />、<InlineMath math="W_1 = 1" /> から、漸化式により <InlineMath math="W_2 = \dfrac{\pi}{4}" />、<InlineMath math="W_3 = \dfrac{2}{3}" />、</p>
                <BlockMath math="W_4 = \dfrac{3}{4}\cdot\dfrac{\pi}{4} = \dfrac{3\pi}{16}" />
                <BlockMath math="W_5 = \dfrac{4}{5}\cdot\dfrac{2}{3} = \dfrac{8}{15}" />
                <p className="mt-2">を得る。偶数番号の値には <InlineMath math="\pi" /> が現れ、奇数番号の値は有理数になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">積分型剰余項のテイラーの定理</h2>

            <p>
                部分積分を繰り返すと、テイラーの定理の剰余項を積分の形で表すことができます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.3-2 (積分型剰余項のテイラーの定理（Taylor's theorem with integral remainder）)">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> と <InlineMath math="x" /> を含む区間で <InlineMath math="C^n" /> 級（<InlineMath math="n \ge 1" />）ならば、</p>
                <BlockMath math="\begin{aligned} f(x) &= \sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(x - a)^k + R_n(x), \\ R_n(x) &= \frac{1}{(n - 1)!}\int_a^x(x - t)^{n-1}f^{(n)}(t)\,dt \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 1" /> のときは第2基本定理により <InlineMath math="\displaystyle f(x) = f(a) + \int_a^xf'(t)\,dt" /> である。<InlineMath math="k < n" /> のとき、<InlineMath math="f" /> は <InlineMath math="C^{k+1}" /> 級であり、</p>
                <BlockMath math="R_k(x) = \dfrac{1}{(k - 1)!}\int_a^x(x - t)^{k-1}f^{(k)}(t)\,dt" />
                <p className="mt-2">に部分積分（<InlineMath math="u = f^{(k)}" />、<InlineMath math="v' = (x - t)^{k-1}" />、<InlineMath math="v = -(x - t)^k/k" />）を適用すると、</p>
                <BlockMath math="\begin{aligned} R_k(x) &= \frac{1}{(k - 1)!}\biggl\{\left[-\frac{(x - t)^k}{k}f^{(k)}(t)\right]_a^x \\ &\qquad + \frac{1}{k}\int_a^x(x - t)^kf^{(k+1)}(t)\,dt\biggr\} \\ &= \frac{f^{(k)}(a)}{k!}(x - a)^k + R_{k+1}(x) \end{aligned}" />
                <p className="mt-2">となる。これを <InlineMath math="k = 1, \dots, n - 1" /> について繰り返せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 11.3-2 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 11.3-3 (積分型剰余項の適用)">
                <p><InlineMath math="f(x) = \ln(1 + x)" /> は <InlineMath math="f^{(n)}(t) = (-1)^{n-1}(n - 1)!\,(1 + t)^{-n}" /> であるから、</p>
                <BlockMath math="R_n(x) = (-1)^{n-1}\int_0^x\frac{(x - t)^{n-1}}{(1 + t)^n}\,dt" />
                <p className="mt-2"><InlineMath math="0 \le x \le 1" /> のとき <InlineMath math="(1 + t)^{-n} \le 1" /> であるから</p>
                <BlockMath math="|R_n(x)| \le \int_0^x(x - t)^{n-1}\,dt = \dfrac{x^n}{n} \to 0" />
                <p className="mt-2"><InlineMath math="-1 < x < 0" /> のとき、<InlineMath math="t \in [x, 0]" /> で <InlineMath math="\dfrac{t - x}{1 + t} \le |x|" /> であるから</p>
                <BlockMath math="\begin{aligned} |R_n(x)| &\le |x|^{n-1}\int_x^0\frac{dt}{1 + t} \\ &= |x|^{n-1}\{-\ln(1 + x)\} \to 0 \end{aligned}" />
                <p className="mt-2">である。したがって、<InlineMath math="-1 < x \le 1" /> で</p>
                <BlockMath math="\ln(1 + x) = \sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}x^n" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用例（2）：ガンマ関数の関数等式</h2>

            <p>
                前章（§10.4）の最後で導いた広義積分 <InlineMath math="\displaystyle \int_0^\infty x^n e^{-x} dx" /> についても、実はライプニッツ則（パラメータ微分）を持ち出さずとも、部分積分だけで帰納的に解くことができます。
            </p>

            <ContentBox type="proposition" title="Proposition 11.3-2 (ガンマ関数の関数等式)">
                <p><InlineMath math="s > 0" /> に対して</p>
                <BlockMath math="\Gamma(s + 1) = s\,\Gamma(s)" />
                <p>が成り立つ。特に、自然数 <InlineMath math="n" /> について <InlineMath math="\Gamma(n + 1) = n!" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 < \varepsilon < R" /> に対して、部分積分により</p>
                <BlockMath math="\int_{\varepsilon}^Rx^se^{-x}\,dx = \left[-x^se^{-x}\right]_{\varepsilon}^R + s\int_{\varepsilon}^Rx^{s-1}e^{-x}\,dx" />
                <p className="mt-2"><InlineMath math="s > 0" /> であるから、<InlineMath math="R \to \infty" /> で <InlineMath math="R^se^{-R} \to 0" />、<InlineMath math="\varepsilon \to +0" /> で <InlineMath math="\varepsilon^se^{-\varepsilon} \to 0" /> である。したがって <InlineMath math="\Gamma(s + 1) = s\,\Gamma(s)" /> を得る。</p>
                <BlockMath math="\Gamma(1) = \int_0^{\infty}e^{-x}\,dx = 1" />
                <p className="mt-2">から、帰納法により <InlineMath math="\Gamma(n + 1) = n!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 11.3-2 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 11.3-4 (ガンマ関数の値)">
                <BlockMath math="\Gamma\left(\dfrac{1}{2}\right) = \int_0^{\infty}x^{-1/2}e^{-x}\,dx" />
                <p>に <InlineMath math="x = u^2" /> を適用すると</p>
                <BlockMath math="2\int_0^{\infty}e^{-u^2}\,du = \sqrt{\pi}" />
                <p className="mt-2">である（Example 10.4-2）。関数等式により、</p>
                <BlockMath math="\Gamma\left(\dfrac{5}{2}\right) = \dfrac{3}{2}\cdot\dfrac{1}{2}\Gamma\left(\dfrac{1}{2}\right) = \dfrac{3\sqrt{\pi}}{4}" />
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「ガンマ関数とベータ関数」について補足しておきます。
            </p>

            <ContentBox type="remark" title="ガンマ関数とベータ関数">
                <p>ガンマ関数とベータ関数の関係や、<InlineMath math="n!" /> の近似を与えるスターリングの公式は、特殊関数論で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「部分積分の厳密な証明と応用」の説明を終えます。最後に、この節の要点を振り返っておきます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§11.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>部分積分の公式</strong>は、積の微分法則の逆の操作であり、微分積分学の基本定理によって保証される。</li>
                    <li>直接計算が困難な積分であっても、階乗や漸化式など数学の他の分野と結びつけることで解を導ける。</li>
                    <li>ウォリス積分やガンマ関数の計算など、解析学の高度な理論の入り口となる重要な応用を支えている。</li>
                    <li>部分積分から、ウォリス積分の漸化式、積分型剰余項のテイラーの定理、ガンマ関数の関数等式が導かれる (Proposition 11.3-1、Theorem 11.3-2、Proposition 11.3-2)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
