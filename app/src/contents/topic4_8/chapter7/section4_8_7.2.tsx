import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LyapunovExponents() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">初期値鋭敏依存性は、近い2点が離れるか否かを述べるだけで、離れる速さまでは測りません。リャプノフ指数は、近接する軌道が離れる（または近づく）指数的な速さを、1つの数で表します。本節では、1次元写像から始めて、リャプノフ指数の基本性質を調べ、高次元の場合（オセレデッツの定理）を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1次元写像のリャプノフ指数</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (リャプノフ指数)">
                <p>区間または円周上の <InlineMath math="C^1" /> 級写像 <InlineMath math="f" /> と点 <InlineMath math="x" /> について、極限が存在するとき、次の値を <InlineMath math="x" /> における<b>リャプノフ指数（Lyapunov exponent）</b>という。ただし、軌道上で <InlineMath math="f'" /> が <InlineMath math="0" /> にならないとする。</p>
                <BlockMath math="\lambda(x) = \lim_{n\to\infty}\frac1n\log|(f^n)'(x)|" />
                <BlockMath math="= \lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}\log|f'(f^k(x))|" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (テント写像)">
                <p>テント写像 <InlineMath math="T(x) = \min(2x,\,2-2x)" /> では、<InlineMath math="1/2" /> を通らない軌道上で <InlineMath math="|T'| = 2" /> なので、<InlineMath math="\displaystyle\lambda(x) = \lim_{n\to\infty}\frac1n\cdot n\log2 = \log2>0" /> である。一方、回転 <InlineMath math="R_\alpha(x) = x+\alpha" /> では <InlineMath math="R_\alpha' = 1" /> なので、<InlineMath math="\lambda = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">リャプノフ指数には、次の基本性質があります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (リャプノフ指数の性質)">
                <p>(1) 周期 <InlineMath math="n" /> の周期点 <InlineMath math="p" /> では、<InlineMath math="\displaystyle\lambda(p) = \frac1n\log|(f^n)'(p)|" /> である。</p>
                <p>(2) 軌道に沿って <InlineMath math="\lambda(f(x)) = \lambda(x)" /> が成り立つ（一方が存在すれば他方も存在する）。</p>
                <p>(3) <InlineMath math="h" /> が、コンパクト集合上の <InlineMath math="C^1" /> 級の微分同相写像で、<InlineMath math="g\circ h = h\circ f" /> を満たすならば、<InlineMath math="\lambda_g(h(x)) = \lambda_f(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(f^{kn})'(p) = ((f^n)'(p))^k" /> で、<InlineMath math="m = kn+r" />（<InlineMath math="0\le r<n" />）の部分は、<InlineMath math="\frac1m" /> 倍して <InlineMath math="k\to\infty" /> で、有界な量の寄与が消えるので、極限が示される。</p>
                <p>(2) 連鎖律により、<InlineMath math="(f^{n+1})'(x) = (f^n)'(f(x))\,f'(x)" /> で、<InlineMath math="\frac1n\log|f'(x)|\to0" /> なので、<InlineMath math="\frac1n\log|(f^n)'(f(x))|" /> と <InlineMath math="\frac1n\log|(f^{n+1})'(x)|" /> の極限は一致する。</p>
                <p>(3) <InlineMath math="g^n\circ h = h\circ f^n" /> を微分して、次を得る。</p>
                <BlockMath math="\begin{aligned}\log|(g^n)'(h(x))| &= \log|(f^n)'(x)|\\&\quad+\log|h'(f^n(x))|-\log|h'(x)|\end{aligned}" />
                <p><InlineMath math="h'" /> は連続で、コンパクト集合上で <InlineMath math="0" /> にならないので、<InlineMath math="\log|h'|" /> は有界である。よって、<InlineMath math="\frac1n" /> 倍して最後の2項が消え、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">周期点でのリャプノフ指数を、具体的に計算します。</p>

            <ContentBox type="example" title="Example 7.2-2 (ロジスティック写像の周期点)">
                <p><InlineMath math="f_4(x) = 4x(1-x)" /> の不動点 <InlineMath math="x = 3/4" /> では、<InlineMath math="f_4'(x) = 4-8x = -2" /> なので、<InlineMath math="\lambda(3/4) = \log2" /> である。<InlineMath math="f_2" /> では、不動点 <InlineMath math="x = 1/2" /> で <InlineMath math="f_2'(1/2) = 0" /> となり、リャプノフ指数は <InlineMath math="-\infty" /> である（Definition 7.2-1 は適用できない）。<InlineMath math="f_{2.5}" /> では、不動点 <InlineMath math="x = 0.6" /> で <InlineMath math="f_{2.5}'(0.6) = 2.5(1-1.2) = -0.5" /> なので、<InlineMath math="\lambda = \log0.5<0" /> で、吸引的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡大とカオス</h2>
            <p className="leading-relaxed">導関数がいたるところで1より大きいならば、写像は初期値鋭敏依存性をもちます。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (拡大写像の鋭敏性)">
                <p>円周 <InlineMath math="S^1 = \mathbb{R}/\mathbb{Z}" /> 上の <InlineMath math="C^1" /> 級写像 <InlineMath math="f" /> が、すべての点で <InlineMath math="|f'|\ge\rho>1" /> を満たすならば、<InlineMath math="f" /> は初期値鋭敏依存性をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> の持ち上げ <InlineMath math="F:\mathbb{R}\to\mathbb{R}" /> の導関数は、連続で絶対値が <InlineMath math="\rho" /> 以上なので、符号が一定である。<InlineMath math="M = \max|F'|" /> とし、<InlineMath math="r = 1/(2M)" /> とおく。実数 <InlineMath math="s,t" /> が <InlineMath math="|s-t|<r" /> を満たすとき、<InlineMath math="\rho|s-t|\le|F(s)-F(t)|\le M|s-t|<1/2" /> である。したがって、<InlineMath math="x,y\in S^1" /> の距離 <InlineMath math="d" /> が <InlineMath math="r" /> 未満なら、次が成り立つ。</p>
                <BlockMath math="d(f(x),f(y))\ge\rho\,d(x,y)" />
                <p><InlineMath math="x\ne y" /> を <InlineMath math="d(x,y)<\min(\varepsilon,r)" /> にとると、<InlineMath math="d(f^n(x),f^n(y))<r" /> が続く限り距離は <InlineMath math="\rho" /> 倍以上になるので、有限回の後に、距離は <InlineMath math="r" /> 以上となる。よって、鋭敏性定数 <InlineMath math="r" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2倍写像に適用します。</p>

            <ContentBox type="example" title="Example 7.2-3 (2倍写像)">
                <p>2倍写像 <InlineMath math="T(x) = 2x\bmod1" /> は、<InlineMath math="T' = 2" /> なので、Proposition 7.2-2 により鋭敏性定数 <InlineMath math="r = 1/4" /> をもつ（<InlineMath math="M = 2" />）。すべての点で <InlineMath math="\lambda = \log2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高次元の場合とオセレデッツの定理</h2>

            <ContentBox type="definition" title="Definition 7.2-2 (高次元のリャプノフ指数)">
                <p><InlineMath math="F" /> を <InlineMath math="\mathbb{R}^d" /> の領域上の <InlineMath math="C^1" /> 級写像とする。点 <InlineMath math="x" /> と接ベクトル <InlineMath math="v\ne0" /> について、極限が存在するとき、次の値を<b>リャプノフ指数</b>という。</p>
                <BlockMath math="\lambda(x,v) = \lim_{n\to\infty}\frac1n\log\|DF^n_x\,v\|" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-4 (トーラス上の線形自己同型)">
                <p><InlineMath math="A = \begin{pmatrix}2&1\\1&1\end{pmatrix}" /> が定める <InlineMath math="T^2" /> 上の写像では、<InlineMath math="DF^n = A^n" /> である。<InlineMath math="A" /> は対称で、固有値 <InlineMath math="\mu = (3+\sqrt5)/2" />、<InlineMath math="\mu^{-1}" /> の固有ベクトルは直交する。<InlineMath math="v = \alpha e_u+\beta e_s" />（単位固有ベクトル）に対し、<InlineMath math="\|A^nv\|^2 = \alpha^2\mu^{2n}+\beta^2\mu^{-2n}" /> である。<InlineMath math="\alpha\ne0" /> なら <InlineMath math="\lambda(v) = \log\mu" />、<InlineMath math="\alpha = 0" /> なら <InlineMath math="\lambda(v) = -\log\mu" /> である。指数の和は <InlineMath math="0 = \log|\det A|" /> で、面積が保存される。</p>
            </ContentBox>
            <p className="leading-relaxed">一般には、リャプノフ指数は、不変測度に関してほとんどすべての点で存在します（不変測度は第8章で扱います）。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (オセレデッツの乗法的エルゴード定理)">
                <p><InlineMath math="F" /> をコンパクト多様体 <InlineMath math="M" /> 上の <InlineMath math="C^1" /> 級微分同相写像とし、<InlineMath math="\mu" /> を <InlineMath math="F" /> の不変確率測度とする。このとき、<InlineMath math="\mu" />-ほとんどすべての点 <InlineMath math="x" /> で、次が成り立つ。</p>
                <p>(1) 有限個の値 <InlineMath math="\lambda_1(x)>\cdots>\lambda_k(x)" /> が存在して、すべての <InlineMath math="v\ne0" /> に対し、<InlineMath math="\lambda(x,v)" /> が存在して、これらのいずれかに等しい。</p>
                <p>(2) 重複度 <InlineMath math="m_i" /> を、<InlineMath math="\lambda(x,v)\le\lambda_i" /> を満たす <InlineMath math="v" /> の部分空間の次元の差として定めると、次が成り立つ。</p>
                <BlockMath math="\lim_{n\to\infty}\frac1n\log|\det DF^n_x| = \sum_{i=1}^km_i\lambda_i" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>行列の積 <InlineMath math="DF^n_x = DF_{F^{n-1}(x)}\cdots DF_x" /> は、<InlineMath math="n\mapsto\log\|DF^n_x\|" /> が劣加法的な量なので、キングマンの劣加法的エルゴード定理により、極限 <InlineMath math="\lim\frac1n\log\|DF^n_x\|" /> が、ほとんどすべての点で存在する。これを外積 <InlineMath math="\Lambda^jDF^n_x" /> にも適用すると、各 <InlineMath math="j" /> について、<InlineMath math="j" /> 次元体積の拡大率が定まり、その差から、個々の指数 <InlineMath math="\lambda_i" /> と、ベクトルの空間の濾過が構成される。行列式は、外積の最高次の場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">エノン写像では、ヤコビ行列式が一定なので、指数の和が決まります。</p>

            <ContentBox type="example" title="Example 7.2-5 (エノン写像の指数の和)">
                <p>エノン写像 <InlineMath math="H(x,y) = (1-ax^2+y,\,bx)" /> では、<InlineMath math="\det DH = -b" /> が一定である。したがって、<InlineMath math="\lambda_1+\lambda_2 = \log|b|" /> となり、<InlineMath math="|b|<1" /> なら <InlineMath math="\lambda_1+\lambda_2<0" /> で、面積が一様に縮む。<InlineMath math="\lambda_1>0" /> ならば、<InlineMath math="\lambda_2 = \log|b|-\lambda_1" /> が決まる。</p>
            </ContentBox>
            <p className="leading-relaxed">リャプノフ指数について、次の点に注意してください。</p>

            <ContentBox type="remark" title="リャプノフ指数とカオスの関係">
                <p>最大のリャプノフ指数が正であることは、通常、カオスの目安とされます。ただし、これは、不変測度に関して、ほとんどすべての点でのふるまいを述べるもので、すべての点で正であるとは限りません。たとえば、<InlineMath math="f_4" /> の不動点 <InlineMath math="0" /> では指数が <InlineMath math="\log4" /> ですが、不動点 <InlineMath math="3/4" /> では <InlineMath math="\log2" /> です。また、流れでは、周期軌道に沿う方向に、指数 <InlineMath math="0" /> が常に1つ現れます（Theorem 6.2-2 の乗数 <InlineMath math="1" /> に対応）。周期軌道、平衡点の安定性は、これらの指数の符号で決まります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リャプノフ指数は、近接軌道の指数的な拡大率を表す。周期点では乗数の対数を周期で割った値で、共役で不変である（Definition 7.2-1、Proposition 7.2-1）。</li>
                    <li>導関数が一様に1より大きい円周写像は鋭敏である（Proposition 7.2-2）。</li>
                    <li>高次元では、オセレデッツの定理により、不変測度に関してほとんどすべての点で指数が存在し、その和は体積の拡大率を与える（Definition 7.2-2、Theorem 7.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
