import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfBoundedOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">作用素ノルムを実際に計算してみます。行列、積分作用素、数列のずらし、掛け算、微分は、関数解析の理論を試すときに必ず使う基本例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列作用素と数列の作用素</h2>
            <p className="leading-relaxed">有限次元では、作用素ノルムは行列の成分で表せます。どのノルムを使うかで公式が変わります。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (行列の作用素ノルム)">
                <p><InlineMath math="m \times n" /> 行列 <InlineMath math="A = (a_{ij})" /> を <InlineMath math="\mathbb{K}^n" /> から <InlineMath math="\mathbb{K}^m" /> への作用素とみる。両方に <InlineMath math="\|\cdot\|_\infty" /> を与えると、作用素ノルムは行の絶対値和の最大値である。</p>
                <BlockMath math="\|A\| = \max_{1 \le i \le m} \sum_{j=1}^n |a_{ij}|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="r" /> とする。<InlineMath math="\displaystyle |(Ax)_i| \le \sum_j |a_{ij}|\,|x_j| \le r\|x\|_\infty" /> なので <InlineMath math="\|A\| \le r" /> である。<InlineMath math="r" /> を与える行 <InlineMath math="i_0" /> をとり、<InlineMath math="a_{i_0 j} \ne 0" /> なら <InlineMath math="x_j = \overline{a_{i_0 j}}/|a_{i_0 j}|" />、そうでなければ <InlineMath math="x_j = 0" /> とする。<InlineMath math="r > 0" /> なら <InlineMath math="\|x\|_\infty = 1" /> で <InlineMath math="(Ax)_{i_0} = r" /> となり、<InlineMath math="\|A\| \ge r" /> である。<InlineMath math="r = 0" /> なら <InlineMath math="A = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な行列で確かめます。</p>

            <ContentBox type="example" title="Example 3.3-1 (2次行列)">
                <p>第1行が <InlineMath math="(1, -2)" />、第2行が <InlineMath math="(3, 4)" /> の行列では、行の絶対値和は <InlineMath math="3" /> と <InlineMath math="7" /> なので、<InlineMath math="\|\cdot\|_\infty" /> に関する作用素ノルムは <InlineMath math="7" /> である。<InlineMath math="x = (1, 1)" /> で達成される。</p>
            </ContentBox>
            <p className="leading-relaxed">ユークリッドノルム <InlineMath math="\|\cdot\|_2" /> に関する作用素ノルムは、2-1 線形代数学II の特異値分解から、最大特異値になります。無限次元の数列空間では、ずらしの作用素が重要です。</p>

            <ContentBox type="example" title="Example 3.3-2 (シフト作用素)">
                <p><InlineMath math="\ell^2" /> 上で<b>右シフト（right shift）</b>と<b>左シフト（left shift）</b>を</p>
                <BlockMath math="\begin{aligned} S_r x &= (0, x_1, x_2, \ldots), \\ S_l x &= (x_2, x_3, \ldots) \end{aligned}" />
                <p>と定める。<InlineMath math="\|S_r x\| = \|x\|" /> なので <InlineMath math="S_r" /> は等長で <InlineMath math="\|S_r\| = 1" />、全射ではない。<InlineMath math="\|S_l x\| \le \|x\|" /> で <InlineMath math="\|S_l e_2\| = 1" /> なので <InlineMath math="\|S_l\| = 1" />、単射ではない。<InlineMath math="S_l S_r = I" /> だが <InlineMath math="S_r S_l \ne I" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">有限次元では「単射なら全射」でしたが、シフトはこれが無限次元で崩れることを示しています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積分作用素</h2>
            <p className="leading-relaxed">行列の添字の和を積分に置き換えると、積分作用素になります。行列の成分にあたるのが核です。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (積分作用素)">
                <p><InlineMath math="K" /> を <InlineMath math="[a,b] \times [a,b]" /> 上の可測関数とする。</p>
                <BlockMath math="(T_K f)(s) = \int_a^b K(s,t) f(t)\,dt" />
                <p>で定まる作用素 <InlineMath math="T_K" /> を<b>積分作用素（integral operator）</b>といい、<InlineMath math="K" /> をその<b>積分核（integral kernel）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (階数1の核)">
                <p><InlineMath math="K(s,t) = u(s)v(t)" /> のとき <InlineMath math="\displaystyle (T_K f)(s) = u(s)\int_a^b v(t)f(t)\,dt" /> なので、値域は <InlineMath math="u" /> の定数倍だけからなる。</p>
            </ContentBox>
            <p className="leading-relaxed">積分作用素の有界性は、核の大きさから判定できます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (積分作用素の有界性)">
                <p>(1) <InlineMath math="K" /> が連続ならば <InlineMath math="T_K \in B(C[a,b])" /> であり、作用素ノルムは次で与えられる。</p>
                <BlockMath math="\|T_K\| = \max_{s} \int_a^b |K(s,t)|\,dt" />
                <p>(2) <InlineMath math="K \in L^2" />（<InlineMath math="[a,b]^2" /> 上）ならば <InlineMath math="T_K \in B(L^2(a,b))" /> であり、次が成り立つ。</p>
                <BlockMath math="\|T_K\| \le \|K\|_{L^2([a,b]^2)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="K" /> の一様連続性より <InlineMath math="T_K f" /> は連続である。右辺を <InlineMath math="M" /> とすると <InlineMath math="|T_K f(s)| \le M\|f\|_\infty" /> なので <InlineMath math="\|T_K\| \le M" /> である。逆に、最大値を与える <InlineMath math="s_0" /> をとり、<InlineMath math="k(t) = K(s_0, t)" /> とする。<InlineMath math="f_\varepsilon = \overline{k}/(|k| + \varepsilon)" /> は連続で <InlineMath math="\|f_\varepsilon\|_\infty \le 1" /> であり、</p>
                <BlockMath math="(T_K f_\varepsilon)(s_0) = \int_a^b \frac{|k|^2}{|k| + \varepsilon}\,dt" />
                <p>となる。<InlineMath math="|k|^2/(|k|+\varepsilon) \ge |k| - \varepsilon" /> なので右辺は <InlineMath math="M - \varepsilon(b-a)" /> 以上であり、<InlineMath math="\|T_K\| \ge M" /> を得る。</p>
                <p>(2) コーシー＝シュワルツの不等式より、ほとんどすべての <InlineMath math="s" /> で</p>
                <BlockMath math="|T_K f(s)|^2 \le \int_a^b |K(s,t)|^2 dt \cdot \|f\|_2^2" />
                <p>である。<InlineMath math="s" /> で積分し、トネリの定理（3-3 測度論 Theorem 5.3-1）を使うと <InlineMath math="\|T_K f\|_2^2 \le \|K\|_{L^2}^2 \|f\|_2^2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">解析学でよく現れる、積分の上端が動く作用素に適用してみます。</p>

            <ContentBox type="example" title="Example 3.3-4 (ヴォルテラ作用素)">
                <p><InlineMath math="\displaystyle (Vf)(s) = \int_0^s f(t)\,dt" /> は、<InlineMath math="t \le s" /> で <InlineMath math="1" />、それ以外で <InlineMath math="0" /> の核をもつ。この核の2乗積分は <InlineMath math="1/2" /> なので、<InlineMath math="L^2(0,1)" /> 上で <InlineMath math="\|V\| \le 1/\sqrt{2}" /> である。真の値は <InlineMath math="2/\pi" /> であることが、第9章のコンパクト自己共役作用素の理論から計算できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">掛け算作用素と微分作用素</h2>
            <p className="leading-relaxed">関数を掛けるだけの作用素は、無限次元版の対角行列です。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (掛け算作用素のノルム)">
                <p><InlineMath math="(\Omega, \mu)" /> を <InlineMath math="\sigma" /> 有限な測度空間、<InlineMath math="g \in L^\infty(\mu)" /> とする。<InlineMath math="M_g f = gf" /> は <InlineMath math="L^2(\mu)" /> 上の有界作用素で、次が成り立つ。</p>
                <BlockMath math="\|M_g\| = \|g\|_\infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|gf| \le \|g\|_\infty |f|" /> a.e. より <InlineMath math="\|M_g\| \le \|g\|_\infty" /> である。<InlineMath math="c < \|g\|_\infty" /> とすると <InlineMath math="\{|g| > c\}" /> は測度が正なので、<InlineMath math="\sigma" /> 有限性より、その部分集合 <InlineMath math="E" /> で <InlineMath math="0 < \mu(E) < \infty" /> のものがとれる。<InlineMath math="f = 1_E" /> に対し <InlineMath math="\|gf\|_2 \ge c\|f\|_2" /> となるので <InlineMath math="\|M_g\| \ge c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分作用素は、これらと違って、自然なノルムでは有界になりません。</p>

            <ContentBox type="example" title="Example 3.3-5 (微分作用素の2つの顔)">
                <p><InlineMath math="D f = f'" /> は、<InlineMath math="C^1[0,1]" /> から <InlineMath math="C[0,1]" /> への作用素として、定義域に <InlineMath math="\|f\|_\infty + \|f'\|_\infty" /> を与えれば有界でノルムは <InlineMath math="1" /> 以下である。しかし <InlineMath math="C[0,1]" /> や <InlineMath math="L^2" /> の部分空間を定義域とみなすと、<InlineMath math="f_n(t) = \sin n\pi t" /> に対し <InlineMath math="\|Df_n\| / \|f_n\| = n\pi" /> となり有界でない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="逆作用素は積分作用素になる">
                <p>微分作用素は有界でなくても、境界条件をつけた方程式の解を与える逆向きの対応は、グリーン関数を核とする積分作用素になり、有界です。そのため微分方程式を調べるときは、逆の作用素に移って議論します。この方法は 9.7 節で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>行列の <InlineMath math="\|\cdot\|_\infty" /> に関する作用素ノルムは、行の絶対値和の最大値である（Proposition 3.3-1）。</li>
                    <li>シフト作用素は、単射性と全射性が一致しない例である。</li>
                    <li>積分作用素は核が連続または <InlineMath math="L^2" /> なら有界である（Theorem 3.3-1）。</li>
                    <li>掛け算作用素のノルムは <InlineMath math="\|g\|_\infty" /> である。微分作用素は一般に有界でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
