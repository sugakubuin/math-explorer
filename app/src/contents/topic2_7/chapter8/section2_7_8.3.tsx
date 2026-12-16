import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_3_1 } from '../figures/Figures';

export default function ConvergentsAndBestApproximation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §8.2 で、近似分数が無理数に急速に収束することを見ました。本節では、その近似がどれほど良いかを詳しく調べます。分母 <InlineMath math="q" /> の分数で誤差 <InlineMath math="1/q^2" /> 程度の近似ができること（ディリクレの近似定理）、そして近似分数が「分母がそれ以下の分数の中で最良の近似」であることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">近似分数による近似の精度</h2>

            <p>
                分母が <InlineMath math="q" /> の分数で実数 <InlineMath math="x" /> を近似すると、最も近いものを選んでも誤差は一般に <InlineMath math="1/(2q)" /> 程度残ります。近似分数はこれよりはるかに良く、誤差が分母の2乗に反比例します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (近似分数の近似精度)">
                <p><InlineMath math="x" /> を無理数とし、<InlineMath math="p_k/q_k" /> をその近似分数とする。すべての <InlineMath math="k \geq 0" /> について</p>
                <BlockMath math="\left| x - \frac{p_k}{q_k} \right| < \frac{1}{q_k^2}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.2-1 より <InlineMath math="|x - p_k/q_k| < 1/(q_k q_{k+1})" /> である。<InlineMath math="q_{k+1} = a_{k+1} q_k + q_{k-1} \geq q_k" />（<InlineMath math="a_{k+1} \geq 1" />、<InlineMath math="q_{k-1} \geq 0" />）なので、<InlineMath math="1/(q_k q_{k+1}) \leq 1/q_k^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\pi" /> の近似分数で、この評価を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-1 (<InlineMath math="\pi" /> の近似分数の精度)</span>}>
                <p>(1) <InlineMath math="22/7 = 3.142857\ldots" /> について <InlineMath math="|\pi - 22/7| \approx 0.00126" /> であり、<InlineMath math="1/7^2 = 1/49 \approx 0.0204" /> より小さい。</p>
                <p className="mt-2">(2) <InlineMath math="355/113 = 3.14159292\ldots" /> について <InlineMath math="|\pi - 355/113| \approx 2.7 \times 10^{-7}" /> であり、<InlineMath math="1/113^2 \approx 7.8 \times 10^{-5}" /> よりはるかに小さい。Theorem 8.2-1 の評価 <InlineMath math="1/(q_3 q_4) = 1/(113 \times 33102) \approx 2.7 \times 10^{-7}" /> が実際の誤差とほぼ一致する。次の部分商 <InlineMath math="292" /> が大きいので <InlineMath math="q_4" /> が大きく、誤差が非常に小さくなっている。</p>

            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<><InlineMath math="22/7" /> と <InlineMath math="355/113" /> の誤差（対数目盛り）。どちらも、実際の誤差は <InlineMath math="1/q^2" /> よりはるかに小さい。</>}>
                <Fig8_3_1 />
            </Figure>

            <p>
                <InlineMath math="1/q^2" /> という評価は、隣り合う近似分数の少なくとも一方については、さらに半分にまで改善できます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (隣り合う近似分数の精度)">
                <p><InlineMath math="x" /> を無理数とする。各 <InlineMath math="k \geq 0" /> について、隣り合う二つの近似分数 <InlineMath math="p_k/q_k" />、<InlineMath math="p_{k+1}/q_{k+1}" /> の少なくとも一方 <InlineMath math="p/q" /> は</p>
                <BlockMath math="\left| x - \frac{p}{q} \right| < \frac{1}{2q^2}" />
                <p className="mt-2">をみたす。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.2-1 より、<InlineMath math="x" /> は <InlineMath math="p_k/q_k" /> と <InlineMath math="p_{k+1}/q_{k+1}" /> の間にあるので</p>
                <BlockMath math="\begin{aligned} &\left| x - \frac{p_k}{q_k} \right| + \left| x - \frac{p_{k+1}}{q_{k+1}} \right| \\ &\quad = \left| \frac{p_{k+1}}{q_{k+1}} - \frac{p_k}{q_k} \right| = \frac{1}{q_k q_{k+1}} \end{aligned}" />
                <p className="mt-2">である（最後の等号は Theorem 8.1-3）。両方が主張の不等式をみたさないと仮定すると、左辺は <InlineMath math="1/(2q_k^2) + 1/(2q_{k+1}^2)" /> 以上である。相加平均と相乗平均の不等式より</p>
                <BlockMath math="\frac{1}{2q_k^2} + \frac{1}{2q_{k+1}^2} \geq \frac{1}{q_k q_{k+1}}" />
                <p className="mt-2">であり、等号は <InlineMath math="q_k = q_{k+1}" /> のときに限る。したがって等号が成り立たなければならず、<InlineMath math="q_k = q_{k+1}" /> かつ二つの誤差はどちらもちょうど <InlineMath math="1/(2q_k^2)" /> である。すると <InlineMath math="x = p_k/q_k \pm 1/(2q_k^2)" /> は有理数となり、<InlineMath math="x" /> が無理数であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\sqrt{2}" /> で、どちらが条件をみたすかを調べてみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-2 (<InlineMath math="\sqrt{2}" /> の場合)</span>}>
                <p>(1) <InlineMath math="3/2" /> について <InlineMath math="|\sqrt{2} - 3/2| = 0.0857\ldots" /> であり、<InlineMath math="1/(2 \cdot 2^2) = 0.125" /> より小さい。</p>
                <p className="mt-2">(2) <InlineMath math="7/5" /> について <InlineMath math="|\sqrt{2} - 7/5| = 0.0142\ldots" /> であり、<InlineMath math="1/(2 \cdot 5^2) = 0.02" /> より小さい。</p>
                <p className="mt-2"><InlineMath math="\sqrt{2}" /> では、この二つの近似分数がどちらも <InlineMath math="1/(2q^2)" /> の評価をみたしている。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレの近似定理</h2>

            <p>
                Theorem 8.3-1 は連分数を使って <InlineMath math="1/q^2" /> の精度の近似を作りました。実は、連分数を使わずに、鳩の巣原理だけで同様の近似の存在を示せます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (ディリクレの近似定理)">
                <p><InlineMath math="x" /> を実数、<InlineMath math="N" /> を正の整数とする。このとき</p>
                <BlockMath math="1 \leq q \leq N, \quad |qx - p| < \frac{1}{N}" />
                <p className="mt-2">をみたす整数 <InlineMath math="p, q" /> が存在する。この定理を<b>ディリクレの近似定理（Dirichlet's approximation theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q = 0, 1, \ldots, N" /> の <InlineMath math="N + 1" /> 個について、<InlineMath math="qx" /> の小数部分 <InlineMath math="\{qx\} = qx - \lfloor qx \rfloor" /> を考える。これらは区間 <InlineMath math="[0, 1)" /> に属する。<InlineMath math="[0, 1)" /> を <InlineMath math="N" /> 個の区間</p>
                <BlockMath math="\left[0, \frac{1}{N}\right), \ \left[\frac{1}{N}, \frac{2}{N}\right), \ \ldots, \ \left[\frac{N - 1}{N}, 1\right)" />
                <p className="mt-2">に分けると、<InlineMath math="N + 1" /> 個の数を <InlineMath math="N" /> 個の区間に入れるので、鳩の巣原理により、ある区間に二つの数 <InlineMath math="\{q_1 x\}" />、<InlineMath math="\{q_2 x\}" />（<InlineMath math="0 \leq q_1 < q_2 \leq N" />）が入る。区間の幅は <InlineMath math="1/N" /> なので</p>
                <BlockMath math="\left|\{q_2 x\} - \{q_1 x\}\right| < \frac{1}{N}" />
                <p className="mt-2">である。<InlineMath math="q = q_2 - q_1" />、<InlineMath math="p = \lfloor q_2 x \rfloor - \lfloor q_1 x \rfloor" /> とおくと、左辺は <InlineMath math="|qx - p|" /> に等しく、<InlineMath math="1 \leq q \leq N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                両辺を <InlineMath math="q" /> で割ると <InlineMath math="|x - p/q| < 1/(qN) \leq 1/q^2" /> となり、近似分数と同じ精度の近似が得られます。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-3 (<InlineMath math="\sqrt{2}" />、<InlineMath math="N = 10" /> の場合)</span>}>
                <p><InlineMath math="x = \sqrt{2}" />、<InlineMath math="N = 10" /> とする。<InlineMath math="q = 1, \ldots, 10" /> について <InlineMath math="|q\sqrt{2} - p|" /> を最小にする <InlineMath math="p" /> を調べると、<InlineMath math="q = 5" />、<InlineMath math="p = 7" /> で</p>
                <BlockMath math="|5\sqrt{2} - 7| = 7.0710\ldots - 7 = 0.0710\ldots < \frac{1}{10}" />
                <p className="mt-2">となる。よって <InlineMath math="|\sqrt{2} - 7/5| < 1/50" /> であり、<InlineMath math="7/5" /> は確かに Example 8.2-3 の近似分数の一つである。</p>

            </ContentBox>

            <p>
                ディリクレの近似定理を <InlineMath math="N" /> を変えながら何度も使うと、良い近似が無限に存在することがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 8.3-1 (良い近似の無限性)">
                <p><InlineMath math="x" /> を無理数とする。このとき</p>
                <BlockMath math="\left| x - \frac{p}{q} \right| < \frac{1}{q^2}" />
                <p className="mt-2">をみたす既約分数 <InlineMath math="p/q" />（<InlineMath math="q \geq 1" />）は無限に存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限個 <InlineMath math="p_1/q_1, \ldots, p_r/q_r" /> しかないと仮定する。<InlineMath math="x" /> は無理数なので <InlineMath math="|q_i x - p_i| > 0" /> であり、その最小値を <InlineMath math="\delta > 0" /> とする。<InlineMath math="1/N < \delta" /> となる正の整数 <InlineMath math="N" /> をとり、Theorem 8.3-2 を適用すると、<InlineMath math="1 \leq q \leq N" />、<InlineMath math="|qx - p| < 1/N" /> となる <InlineMath math="p, q" /> がある。<InlineMath math="p/q" /> を約分して <InlineMath math="p'/q'" /> とすると <InlineMath math="|q'x - p'| \leq |qx - p| < 1/N" /> であり、</p>
                <BlockMath math="\left| x - \frac{p'}{q'} \right| < \frac{1}{q'N} \leq \frac{1}{q'^2}" />
                <p className="mt-2">（<InlineMath math="q' \leq q \leq N" />）である。よって <InlineMath math="p'/q'" /> も条件をみたすが、<InlineMath math="|q'x - p'| < 1/N < \delta" /> なので <InlineMath math="p_1/q_1, \ldots, p_r/q_r" /> のどれとも異なる。これは仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この系は、<InlineMath math="x" /> が無理数であるという仮定を本質的に使っています。有理数では状況がまったく異なります。
            </p>

            <ContentBox type="example" title="Example 8.3-4 (有理数の場合)">
                <p><InlineMath math="x = a/b" />（<InlineMath math="b \geq 1" />、既約）を有理数とし、<InlineMath math="p/q \neq a/b" /> とする。<InlineMath math="aq - bp" /> は <InlineMath math="0" /> でない整数なので <InlineMath math="|aq - bp| \geq 1" /> であり</p>
                <BlockMath math="\left| \frac{a}{b} - \frac{p}{q} \right| = \frac{|aq - bp|}{bq} \geq \frac{1}{bq}" />
                <p className="mt-2">である。<InlineMath math="|a/b - p/q| < 1/q^2" /> なら <InlineMath math="1/(bq) < 1/q^2" />、すなわち <InlineMath math="q < b" /> でなければならない。各 <InlineMath math="q" /> について条件をみたす <InlineMath math="p" /> は有限個なので、<InlineMath math="a/b" /> 以外で <InlineMath math="1/q^2" /> より良い近似は有限個しかない。例えば <InlineMath math="x = 1/2" /> について、<InlineMath math="q = 1" /> では <InlineMath math="|1/2 - p| \geq 1/2" /> で <InlineMath math="1" /> 未満なのは <InlineMath math="p = 0, 1" /> の2個である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最良近似</h2>

            <p>
                近似分数は良い近似であるだけでなく、ある意味で「最良」です。まず、<InlineMath math="|qx - p|" /> という量で測った最良性を示します。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-3 (最良近似の定理)">
                <p><InlineMath math="x" /> を無理数とし、<InlineMath math="p_k/q_k" /> をその近似分数とする。<InlineMath math="k \geq 0" /> と、<InlineMath math="0 < q < q_{k+1}" /> をみたす整数 <InlineMath math="p, q" /> について</p>
                <BlockMath math="|qx - p| \geq |q_k x - p_k|" />
                <p className="mt-2">が成り立ち、等号は <InlineMath math="(p, q) = (p_k, q_k)" /> のときに限る。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連立方程式 <InlineMath math="p = u p_k + v p_{k+1}" />、<InlineMath math="q = u q_k + v q_{k+1}" /> を <InlineMath math="u, v" /> について解くと</p>
                <BlockMath math="\begin{aligned} u &= \frac{p q_{k+1} - q p_{k+1}}{p_k q_{k+1} - p_{k+1} q_k}, \\ v &= \frac{q p_k - p q_k}{p_k q_{k+1} - p_{k+1} q_k} \end{aligned}" />
                <p className="mt-2">であり、Theorem 8.1-3 より分母は <InlineMath math="\pm 1" /> なので、<InlineMath math="u, v" /> は整数である。</p>
                <p className="mt-2"><InlineMath math="v = 0" /> の場合：<InlineMath math="q = u q_k > 0" /> より <InlineMath math="u \geq 1" /> であり、<InlineMath math="|qx - p| = u|q_k x - p_k| \geq |q_k x - p_k|" /> である。等号は <InlineMath math="u = 1" />、すなわち <InlineMath math="(p, q) = (p_k, q_k)" /> のときに限る。</p>
                <p className="mt-2"><InlineMath math="u = 0" /> の場合：<InlineMath math="q = v q_{k+1}" /> で <InlineMath math="q > 0" /> より <InlineMath math="v \geq 1" /> となり、<InlineMath math="q \geq q_{k+1}" /> となって仮定に反する。</p>
                <p className="mt-2"><InlineMath math="u, v" /> がともに <InlineMath math="0" /> でない場合：<InlineMath math="u" /> と <InlineMath math="v" /> は異符号である。実際、<InlineMath math="v > 0" /> なら <InlineMath math="u q_k = q - v q_{k+1} < q_{k+1} - q_{k+1} = 0" /> より <InlineMath math="u < 0" /> であり、<InlineMath math="v < 0" /> なら <InlineMath math="u q_k = q - v q_{k+1} > 0" /> より <InlineMath math="u > 0" /> である。一方、Theorem 8.2-1 より <InlineMath math="q_k x - p_k" /> と <InlineMath math="q_{k+1} x - p_{k+1}" /> は異符号（符号はそれぞれ <InlineMath math="(-1)^k" />、<InlineMath math="(-1)^{k+1}" />）である。したがって <InlineMath math="u(q_k x - p_k)" /> と <InlineMath math="v(q_{k+1} x - p_{k+1})" /> は同符号であり</p>
                <BlockMath math="\begin{aligned} |qx - p| &= |u(q_k x - p_k) + v(q_{k+1} x - p_{k+1})| \\ &= |u||q_k x - p_k| + |v||q_{k+1} x - p_{k+1}| \\ &> |q_k x - p_k| \end{aligned}" />
                <p className="mt-2">である。最後の不等号は <InlineMath math="|u| \geq 1" /> と、<InlineMath math="v \neq 0" />、<InlineMath math="q_{k+1} x - p_{k+1} \neq 0" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理から、分数どうしの距離 <InlineMath math="|x - p/q|" /> で測っても、近似分数が最良であることが従います。
            </p>

            <ContentBox type="corollary" title="Corollary 8.3-2 (近似分数は最良近似である)">
                <p><InlineMath math="x" /> を無理数とし、<InlineMath math="k \geq 1" /> とする。分母が <InlineMath math="1 \leq q \leq q_k" /> をみたし <InlineMath math="p/q \neq p_k/q_k" /> である分数 <InlineMath math="p/q" /> について</p>
                <BlockMath math="\left| x - \frac{p}{q} \right| > \left| x - \frac{p_k}{q_k} \right|" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|x - p/q| \leq |x - p_k/q_k|" /> と仮定する。両辺に <InlineMath math="q \leq q_k" /> を掛けると</p>
                <BlockMath math="|qx - p| = q\left|x - \frac{p}{q}\right| \leq q_k \left|x - \frac{p_k}{q_k}\right| = |q_k x - p_k|" />
                <p className="mt-2">である。<InlineMath math="k \geq 1" /> では <InlineMath math="q_{k+1} = a_{k+1} q_k + q_{k-1} > q_k" />（<InlineMath math="q_{k-1} \geq 1" />）なので <InlineMath math="q < q_{k+1}" /> であり、Theorem 8.3-3 より <InlineMath math="|qx - p| \geq |q_k x - p_k|" />、等号は <InlineMath math="(p, q) = (p_k, q_k)" /> のときに限る。よって <InlineMath math="(p, q) = (p_k, q_k)" /> となり、<InlineMath math="p/q \neq p_k/q_k" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\pi" /> の近似 <InlineMath math="355/113" /> がどれほど優れているかを、この系で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-5 (<InlineMath math="355/113" /> の最良性)</span>}>
                <p><InlineMath math="355/113" /> は <InlineMath math="\pi" /> の第3近似分数なので、Corollary 8.3-2 より、分母が <InlineMath math="113" /> 以下の分数の中で <InlineMath math="\pi" /> に最も近い。例えば <InlineMath math="311/99 = 3.141414\ldots" /> は分母が <InlineMath math="113" /> 以下で、<InlineMath math="|\pi - 311/99| \approx 1.8 \times 10^{-4}" /> であり、<InlineMath math="|\pi - 355/113| \approx 2.7 \times 10^{-7}" /> より大きい。分母が <InlineMath math="113" /> 以下の分数を一つずつ調べなくても、この結論が得られる。</p>

            </ContentBox>

            <p>
                最後に、ある分数が近似分数かどうかを、誤差の大きさだけから判定する方法を示します。これは Chapter 9 でペル方程式を解く鍵になります。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-4 (ルジャンドルの判定法)">
                <p><InlineMath math="x" /> を無理数とし、<InlineMath math="p/q" />（<InlineMath math="q \geq 1" />）を既約分数とする。</p>
                <BlockMath math="\left| x - \frac{p}{q} \right| < \frac{1}{2q^2}" />
                <p className="mt-2">ならば、<InlineMath math="p/q" /> は <InlineMath math="x" /> の近似分数である。この結果を<b>ルジャンドルの判定法</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q_0 = 1 \leq q" /> であり、<InlineMath math="q_k \to \infty" />（Theorem 8.2-1 の証明）なので、<InlineMath math="q_k \leq q < q_{k+1}" /> となる <InlineMath math="k \geq 0" /> がある。Theorem 8.3-3 より</p>
                <BlockMath math="|q_k x - p_k| \leq |qx - p| = q\left|x - \frac{p}{q}\right| < \frac{1}{2q}" />
                <p className="mt-2">であり、<InlineMath math="|x - p_k/q_k| < 1/(2q q_k)" /> である。</p>
                <p className="mt-2"><InlineMath math="p/q \neq p_k/q_k" /> と仮定する。<InlineMath math="pq_k - qp_k" /> は <InlineMath math="0" /> でない整数なので</p>
                <BlockMath math="\begin{aligned} \frac{1}{q q_k} &\leq \frac{|pq_k - qp_k|}{q q_k} = \left|\frac{p}{q} - \frac{p_k}{q_k}\right| \\ &\leq \left|x - \frac{p}{q}\right| + \left|x - \frac{p_k}{q_k}\right| < \frac{1}{2q^2} + \frac{1}{2q q_k} \end{aligned}" />
                <p className="mt-2">となる。両辺から <InlineMath math="1/(2q q_k)" /> を引くと <InlineMath math="1/(2q q_k) < 1/(2q^2)" />、すなわち <InlineMath math="q < q_k" /> となり、<InlineMath math="q_k \leq q" /> に反する。よって <InlineMath math="p/q = p_k/q_k" /> であり、どちらも既約分数で分母が正なので <InlineMath math="p = p_k" />、<InlineMath math="q = q_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この判定法が使える例と使えない例を見ます。
            </p>

            <ContentBox type="example" title={<span>Example 8.3-6 (<InlineMath math="\sqrt{2}" /> の近似分数の判定)</span>}>
                <p>(1) <InlineMath math="17/12 = 1.41666\ldots" /> について <InlineMath math="|\sqrt{2} - 17/12| \approx 0.00245" /> であり、<InlineMath math="1/(2 \cdot 12^2) = 1/288 \approx 0.00347" /> より小さい。Theorem 8.3-4 より <InlineMath math="17/12" /> は <InlineMath math="\sqrt{2}" /> の近似分数であり、実際 Example 8.2-3 の第3近似分数である。</p>
                <p className="mt-2">(2) <InlineMath math="10/7 = 1.42857\ldots" /> について <InlineMath math="|\sqrt{2} - 10/7| \approx 0.0144" /> であり、<InlineMath math="1/(2 \cdot 7^2) = 1/98 \approx 0.0102" /> より大きいので判定法は使えない。実際 <InlineMath math="10/7" /> は <InlineMath math="\sqrt{2}" /> の近似分数ではない（近似分数の分母は <InlineMath math="1, 2, 5, 12, \ldots" /> である）。</p>

            </ContentBox>

            <p>
                連分数による近似は、暦という身近なところにも現れます。
            </p>

            <ContentBox type="remark" title="暦と連分数">
                <p>1年（太陽年）はおよそ <InlineMath math="365.24219" /> 日です。端数 <InlineMath math="0.24219" /> を連分数に展開すると <InlineMath math="[0; 4, 7, 1, 3, \ldots]" /> となり、近似分数は</p>
                <BlockMath math="\frac{1}{4}, \quad \frac{7}{29}, \quad \frac{8}{33}, \quad \frac{31}{128}, \quad \ldots" />
                <p className="mt-2">です。<InlineMath math="1/4" /> は「4年に1回閏年」というユリウス暦の規則、<InlineMath math="8/33" /> は「33年に8回閏年」という一部の暦法で採用された規則にあたります。現在のグレゴリオ暦は「400年に97回」（<InlineMath math="97/400 = 0.2425" />）で、近似分数ではありませんが、10進法で扱いやすいように選ばれています。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「近似分数と最良近似」を学びました。大切な点を次に整理します。続く §8.4 では「周期連分数と二次無理数」に進みます。
            </p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無理数の近似分数は <InlineMath math="|x - p_k/q_k| < 1/q_k^2" /> をみたし（Theorem 8.3-1）、隣り合う近似分数の一方は <InlineMath math="1/(2q^2)" /> の精度をもつ（Proposition 8.3-1）。</li>
                    <li>任意の実数 <InlineMath math="x" /> と <InlineMath math="N" /> に対し、<InlineMath math="1 \leq q \leq N" />、<InlineMath math="|qx - p| < 1/N" /> となる <InlineMath math="p, q" /> がある（ディリクレの近似定理、Theorem 8.3-2）。無理数には <InlineMath math="|x - p/q| < 1/q^2" /> となる分数が無限にある（Corollary 8.3-1）。</li>
                    <li><InlineMath math="0 < q < q_{k+1}" /> なら <InlineMath math="|qx - p| \geq |q_k x - p_k|" /> であり（Theorem 8.3-3）、近似分数は分母がそれ以下の分数の中で最良の近似である（Corollary 8.3-2）。</li>
                    <li><InlineMath math="|x - p/q| < 1/(2q^2)" /> なら <InlineMath math="p/q" /> は近似分数である（ルジャンドルの判定法、Theorem 8.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
