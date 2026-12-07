import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CanonicalTransformationHamiltonJacobi() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">正準方程式は、変数の取り替え方を工夫すると簡単になります。本節では、方程式の形を保つ正準変換を母関数で作り、解くべき問題を1つの偏微分方程式に帰着させます。簡単のため自由度を <InlineMath math="1" /> とし、ハミルトニアン <InlineMath math="H(t, q, p)" /> は <InlineMath math="C^2" /> 級とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">母関数による正準変換</h2>
            <p className="leading-relaxed">勝手な変数変換では、正準方程式の形は崩れます。形を保つ変換を組織的に作る方法があります。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (正準変換と母関数)">
                <p>変数変換 <InlineMath math="(q, p) \mapsto (Q, P)" />（<InlineMath math="t" /> に依存してよい）が、任意の正準方程式の解を、ある関数 <InlineMath math="K(t, Q, P)" /> の正準方程式の解に移すとき、<b>正準変換（canonical transformation）</b>という。<InlineMath math="C^2" /> 級関数 <InlineMath math="W(t, q, P)" /> が <InlineMath math="W_{qP} \neq 0" /> を満たすとき、次の関係で <InlineMath math="(Q, P)" /> を定める。<InlineMath math="W" /> を<b>母関数（generating function）</b>という。</p>
                <BlockMath math="\begin{aligned} p &= W_q(t, q, P), \\ Q &= W_P(t, q, P) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (恒等変換と座標の入れ替え)">
                <p><InlineMath math="W = qP" /> では <InlineMath math="p = P" />、<InlineMath math="Q = q" /> で恒等変換になる。<InlineMath math="W = (q^2 + q) P" /> では <InlineMath math="Q = q^2 + q" />、<InlineMath math="p = (2q + 1) P" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">条件 <InlineMath math="W_{qP} \neq 0" /> により、1つ目の式は <InlineMath math="P" /> について局所的に解けます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (母関数が定める変換は正準)">
                <p>Definition 5.4-1 の変換は正準変換であり、新しいハミルトニアンは次で与えられる。</p>
                <BlockMath math="K = H + \frac{\partial W}{\partial t}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> の定義式を <InlineMath math="(t, q, P)" /> の恒等式として書くと、次のようになる。</p>
                <BlockMath math="K(t, W_P, P) = H(t, q, W_q) + W_t(t, q, P)" />
                <p><InlineMath math="q" /> で偏微分すると <InlineMath math="K_Q W_{qP} = H_q + H_p W_{qq} + W_{tq}" /> を得る。一方、解に沿って <InlineMath math="p = W_q" /> を <InlineMath math="t" /> で微分すると <InlineMath math="\dot{p} = W_{qt} + W_{qq} \dot{q} + W_{qP} \dot{P}" /> である。<InlineMath math="\dot{q} = H_p" />、<InlineMath math="\dot{p} = -H_q" /> を使うと、右辺 <InlineMath math="H_q + H_p W_{qq} + W_{tq}" /> は <InlineMath math="-W_{qP} \dot{P}" /> に等しい。<InlineMath math="W_{qP} \neq 0" /> なので <InlineMath math="\dot{P} = -K_Q" /> となる。</p>
                <p>次に恒等式を <InlineMath math="P" /> で偏微分すると <InlineMath math="K_Q W_{PP} + K_P = H_p W_{qP} + W_{tP}" /> を得る。<InlineMath math="Q = W_P" /> を <InlineMath math="t" /> で微分すると次のようになる。</p>
                <BlockMath math="\dot{Q} = W_{tP} + W_{qP} H_p + W_{PP} \dot{P}" />
                <p><InlineMath math="\dot{P} = -K_Q" /> を代入して前の式と比べると <InlineMath math="\dot{Q} = K_P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">新しいハミルトニアン <InlineMath math="K" /> が簡単になるように <InlineMath math="W" /> を選ぶのが、次の目標です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミルトン＝ヤコビ方程式</h2>
            <p className="leading-relaxed">最も簡単な場合は <InlineMath math="K = 0" /> です。このとき <InlineMath math="Q, P" /> はともに定数になります。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (ハミルトン＝ヤコビ方程式と完全解)">
                <p>関数 <InlineMath math="S(t, q)" /> についての次の1階偏微分方程式を<b>ハミルトン＝ヤコビ方程式（Hamilton-Jacobi equation）</b>という。</p>
                <BlockMath math="\frac{\partial S}{\partial t} + H \Bigl( t, q, \frac{\partial S}{\partial q} \Bigr) = 0" />
                <p>定数 <InlineMath math="\alpha" /> を含む解 <InlineMath math="S(t, q, \alpha)" /> で <InlineMath math="S_{q \alpha} \neq 0" /> を満たすものを<b>完全解（complete solution）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (自由粒子)">
                <p><InlineMath math="H = p^2/(2m)" /> では、<InlineMath math="S = \alpha q - \alpha^2 t / (2m)" /> が完全解である。実際 <InlineMath math="S_t = -\alpha^2/(2m)" />、<InlineMath math="S_q = \alpha" /> で方程式を満たし、<InlineMath math="S_{q\alpha} = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">完全解が1つ見つかれば、微分方程式を解かずに運動が求まります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ヤコビの定理)">
                <p><InlineMath math="S(t, q, \alpha)" /> を完全解とする。定数 <InlineMath math="\alpha, \beta" /> に対し、次の2式で定まる <InlineMath math="(q(t), p(t))" /> は正準方程式の解である。</p>
                <BlockMath math="\begin{aligned} \frac{\partial S}{\partial \alpha}(t, q, \alpha) &= \beta, \\ p &= \frac{\partial S}{\partial q}(t, q, \alpha) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>母関数 <InlineMath math="W = S(t, q, P)" /> の定める変換では、<InlineMath math="Q = S_\alpha" />、<InlineMath math="p = S_q" /> で、<InlineMath math="K = H + S_t = 0" /> である。Theorem 5.4-1 の2つの偏微分の式を逆にたどる。恒等式 <InlineMath math="0 = H(t, q, S_q) + S_t" /> を <InlineMath math="\alpha" /> で偏微分すると <InlineMath math="H_p S_{q\alpha} + S_{t\alpha} = 0" /> である。一方 <InlineMath math="S_\alpha(t, q(t), \alpha) = \beta" /> を <InlineMath math="t" /> で微分すると <InlineMath math="S_{\alpha t} + S_{\alpha q} \dot{q} = 0" /> となる。<InlineMath math="S_{q\alpha} \neq 0" /> より <InlineMath math="\dot{q} = H_p" /> を得る。次に恒等式を <InlineMath math="q" /> で偏微分すると <InlineMath math="H_q + H_p S_{qq} + S_{tq} = 0" /> である。<InlineMath math="\dot{p} = S_{qt} + S_{qq} \dot{q}" /> と比べて <InlineMath math="\dot{p} = -H_q" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">調和振動子で、この解法を実行してみます。</p>

            <ContentBox type="example" title="Example 5.4-3 (調和振動子)">
                <p><InlineMath math="H = p^2/(2m) + m \omega^2 q^2 / 2" /> とする。<InlineMath math="S = R(q) - \alpha t" /> とおくと、次の常微分方程式になる。</p>
                <BlockMath math="\frac{R'(q)^2}{2m} + \frac{m \omega^2 q^2}{2} = \alpha" />
                <p><InlineMath math="\partial S / \partial \alpha = \beta" /> は <InlineMath math="\int m\, dq / R'(q) = t + \beta" /> となる。積分を実行すると次を得る。</p>
                <BlockMath math="q = \sqrt{\frac{2\alpha}{m \omega^2}}\, \sin \omega (t + \beta)" />
                <p>定数 <InlineMath math="\alpha" /> は力学的エネルギーである。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="作用と波面">
                <p><InlineMath math="S" /> は、端点の関数としてみた作用積分です。等高線 <InlineMath math="S = " /> 一定は波面にあたり、正準方程式の解はそれを横切る光線にあたります。この力学と光学の類似は、シュレーディンガーが波動力学を作る手がかりになりました。シンプレクティック幾何の立場では、正準変換はシンプレクティック形式を保つ写像です（5-24 シンプレクティック幾何学）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>母関数 <InlineMath math="W(t, q, P)" /> は正準変換を定め、<InlineMath math="K = H + W_t" /> となる。</li>
                    <li><InlineMath math="K = 0" /> とする母関数が、ハミルトン＝ヤコビ方程式の解である。</li>
                    <li>完全解があれば、<InlineMath math="S_\alpha = \beta" />、<InlineMath math="p = S_q" /> から運動が求まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
