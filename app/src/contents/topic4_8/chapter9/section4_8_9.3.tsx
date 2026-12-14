import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_3_2 } from '../figures/Figures';

export default function JuliaSetsOfPolynomials() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多項式は、<InlineMath math="\infty" /> が超吸引的な不動点になるので、有理写像の中でも、扱いやすい対象です。本節では、遠方で軌道が発散する性質を用いて、ジュリア集合を、軌道が有界にとどまる点の集合の境界として特徴づけます。さらに、グリーン関数とボエッチャー座標を用いて、ジュリア集合が連結になる条件を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">充填ジュリア集合</h2>

            <ContentBox type="definition" title="Definition 9.3-1 (充填ジュリア集合と脱出集合)">
                <p>次数 <InlineMath math="d\ge2" /> の多項式 <InlineMath math="P" /> に対し、軌道が有界にとどまる点の集合を<b>充填ジュリア集合（filled Julia set）</b>といい、<InlineMath math="K(P)" /> で表す。補集合 <InlineMath math="E(P) = \mathbb{C}\setminus K(P)" /> を<b>脱出集合（escaping set）</b>という。</p>
                <BlockMath math="K(P) = \bigl\{z\in\mathbb{C} : \sup_{n\ge0}|P^n(z)|<\infty\bigr\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-1 (充填ジュリア集合の例)">
                <p><InlineMath math="P(z) = z^2" /> では、<InlineMath math="|z|\le1" /> で軌道が有界、<InlineMath math="|z|>1" /> で <InlineMath math="|P^n(z)|\to\infty" /> なので、<InlineMath math="K(P)" /> は閉単位円板である。<InlineMath math="P(z) = z^2-2" /> では、Example 9.2-3 から、<InlineMath math="E(P)" /> が <InlineMath math="\mathbb{C}\setminus[-2,2]" /> で、<InlineMath math="K(P) = [-2,2]" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">遠方では、多項式は最高次の項で決まり、軌道は急速に発散します。</p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (脱出半径)">
                <p><InlineMath math="P(z) = z^d+a_{d-1}z^{d-1}+\cdots+a_0" />（<InlineMath math="d\ge2" />）とし、<InlineMath math="\displaystyle A = \sum_{i<d}|a_i|" />、<InlineMath math="R = \max(1,A+2)" /> とおく。</p>
                <p>(1) <InlineMath math="|z|>R" /> ならば、<InlineMath math="|P(z)|\ge2|z|" /> で、<InlineMath math="|P^n(z)|\ge2^n|z|\to\infty" /> である。</p>
                <p>(2) <InlineMath math="\displaystyle K(P) = \bigcap_{n\ge0}\{z : |P^n(z)|\le R\}" /> で、<InlineMath math="K(P)" /> はコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="|z|>R\ge1" /> では、<InlineMath math="|P(z)|\ge|z|^d-A|z|^{d-1} = |z|^{d-1}(|z|-A)\ge|z|\cdot2" /> である。したがって <InlineMath math="|P(z)|\ge2|z|>R" /> で、帰納的に <InlineMath math="|P^n(z)|\ge2^n|z|" /> である。</p>
                <p>(2) ある <InlineMath math="n" /> で <InlineMath math="|P^n(z)|>R" /> なら、(1) により軌道は発散し、<InlineMath math="z\notin K(P)" /> である。逆に、軌道が有界なら、すべての <InlineMath math="n" /> で <InlineMath math="|P^n(z)|\le R" /> でなければならない。この条件は、連続関数 <InlineMath math="P^n" /> による閉集合 <InlineMath math="\{|w|\le R\}" /> の逆像の共通部分なので、閉集合で、有界であるからコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質から、ジュリア集合は、充填ジュリア集合の境界として決まります。</p>

            <ContentBox type="proposition" title="Proposition 9.3-2 (ジュリア集合と充填ジュリア集合の境界)">
                <p>多項式 <InlineMath math="P" />（次数 <InlineMath math="d\ge2" />）について、<InlineMath math="J(P) = \partial K(P)" /> である。また、<InlineMath math="\infty\in F(P)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 9.3-1 (1) から、<InlineMath math="\{|z|>R\}\cup\{\infty\}" /> 上で <InlineMath math="P^n\to\infty" /> が一様に成り立つので、<InlineMath math="\infty\in F(P)" /> であり、脱出集合 <InlineMath math="E(P)" /> の各点の近傍でも、ある <InlineMath math="n" /> の後に <InlineMath math="|P^n|>R" /> となり、同様に <InlineMath math="P^n\to\infty" /> である。よって <InlineMath math="E(P)\subset F(P)" /> である。<InlineMath math="K(P)" /> の内部では、<InlineMath math="|P^n|\le R" /> で、一様有界な正則関数の族は、コーシーの評価とアルツェラ＝アスコリの定理により正規なので、内部も <InlineMath math="F(P)" /> に属する。したがって <InlineMath math="J(P)\subset K(P)\setminus\mathrm{int}K(P) = \partial K(P)" /> である。</p>
                <p>逆に、<InlineMath math="z\in\partial K(P)" /> とし、<InlineMath math="z\in F(P)" /> と仮定する。<InlineMath math="z" /> の連結な近傍 <InlineMath math="N" /> 上で <InlineMath math="\{P^n\}" /> が正規で、部分列 <InlineMath math="P^{n_k}\to g" /> が広義一様に収束する。球面距離での、正則関数列の極限 <InlineMath math="g" /> は、正則関数か、恒等的に <InlineMath math="\infty" /> である。<InlineMath math="z\in\partial K(P)" /> なので、<InlineMath math="N" /> は <InlineMath math="E(P)" /> の点を含み、その開集合上で <InlineMath math="g = \infty" /> となる。したがって <InlineMath math="g\equiv\infty" /> で、<InlineMath math="P^{n_k}(z)\to\infty" /> となるが、<InlineMath math="z\in K(P)" /> なので、軌道は有界であり、矛盾する。よって <InlineMath math="z\in J(P)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グリーン関数とボエッチャー座標</h2>

            <ContentBox type="proposition" title="Proposition 9.3-3 (グリーン関数)">
                <p>多項式 <InlineMath math="P(z) = z^d+\cdots" />（<InlineMath math="d\ge2" />）に対し、次の極限は <InlineMath math="\mathbb{C}" /> 上で一様に収束し、連続関数 <InlineMath math="G_P" /> を定める。ただし、<InlineMath math="\log^+t = \max(\log t,0)" /> である。</p>
                <BlockMath math="G_P(z) = \lim_{n\to\infty}\frac{1}{d^n}\log^+|P^n(z)|" />
                <p>この <InlineMath math="G_P" /> は、次を満たす。</p>
                <p>(1) <InlineMath math="G_P\circ P = d\cdot G_P" /> である。</p>
                <p>(2) <InlineMath math="K(P)" /> 上で <InlineMath math="G_P = 0" /> で、<InlineMath math="E(P)" /> 上で <InlineMath math="G_P>0" /> である。</p>
                <p>(3) <InlineMath math="z\to\infty" /> で、<InlineMath math="G_P(z) = \log|z|+o(1)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="|z|>R" /> では、<InlineMath math="P(z) = z^d(1+\varepsilon(z))" />（<InlineMath math="|\varepsilon(z)|\le C/|z|" />）なので、<InlineMath math="\bigl|\log|P(z)|-d\log|z|\bigr|\le C'" /> が一様に成り立つ。<InlineMath math="P^n(z)" /> が <InlineMath math="|\cdot|>R" /> の範囲にある限り、これを <InlineMath math="P^n(z)" /> に適用して、項の差が <InlineMath math="C'd^{-n-1}" /> で抑えられ、級数が一様収束する。<InlineMath math="|P^n(z)|\le R" /> が続く点では、<InlineMath math="\log^+|P^n(z)|\le\log R" /> が有界で、極限は <InlineMath math="0" /> である。(1) は、定義から従い、(2)(3) は、収束の評価から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">グリーン関数は、遠方の挙動を測り、<InlineMath math="\infty" /> の近くで、写像を標準形に線形化するボエッチャーの定理を導きます。</p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (ボエッチャーの定理)">
                <p>多項式 <InlineMath math="P(z) = z^d+\cdots" />（<InlineMath math="d\ge2" />）に対し、<InlineMath math="\infty" /> の近傍で、正則な単射 <InlineMath math="\phi" /> が存在して、次を満たす。</p>
                <BlockMath math="\phi(P(z)) = \phi(z)^d,\qquad\phi(z) = z+O(1)\ (z\to\infty)" />
                <p>特に、<InlineMath math="\log|\phi| = G_P" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="|z|>R" /> で、<InlineMath math="\phi_n(z) = (P^n(z))^{1/d^n}" /> を、<InlineMath math="z" /> に近い分枝で定める。Proposition 9.3-3 の評価と同じく、<InlineMath math="\phi_{n+1}/\phi_n = \bigl(P(w)/w^d\bigr)^{1/d^{n+1}}" />（<InlineMath math="w = P^n(z)" />）で、<InlineMath math="\log" /> が <InlineMath math="O(d^{-n}/|w|)" /> と評価され、<InlineMath math="\phi_n" /> は一様収束する。極限 <InlineMath math="\phi" /> は、<InlineMath math="\phi_n(P(z)) = \phi_{n+1}(z)^d" /> から、<InlineMath math="\phi\circ P = \phi^d" /> を満たし、<InlineMath math="\phi(z) = z+O(1)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連結性の判定</h2>
            <p className="leading-relaxed">2次多項式 <InlineMath math="P_c(z) = z^2+c" /> では、臨界点（<InlineMath math="P_c' = 0" /> となる点）は <InlineMath math="0" /> のみで、その軌道が、ジュリア集合の形を決めます。まず、<InlineMath math="c" /> が大きいときに、臨界点が発散することを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 9.3-4 (c が大きいとき)">
                <p><InlineMath math="|c|>2" /> ならば、<InlineMath math="P_c^n(0)\to\infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta = |c|-2>0" /> とおく。<InlineMath math="|z|\ge|c|" /> のとき、<InlineMath math="|P_c(z)|\ge|z|^2-|c|\ge|z|(|z|-1)\ge|z|(1+\delta)" /> で、<InlineMath math="|P_c(z)|>|c|" /> も成り立つ。<InlineMath math="P_c(0) = c" /> なので、帰納的に <InlineMath math="|P_c^n(0)|\ge|c|(1+\delta)^{n-1}" /> を得て、<InlineMath math="\to\infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これらの準備のもとで、ジュリア集合の連結性について、次が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 9.3-2 (ファトゥ＝ジュリアの二分法)">
                <p><InlineMath math="P_c(z) = z^2+c" /> について、次のどちらか一方のみが成り立つ。</p>
                <p>(1) <InlineMath math="P_c^n(0)" /> が有界ならば、<InlineMath math="K(P_c)" /> と <InlineMath math="J(P_c)" /> は連結である。</p>
                <p>(2) <InlineMath math="P_c^n(0)\to\infty" /> ならば、<InlineMath math="J(P_c) = K(P_c)" /> は、カントール集合（完全不連結なコンパクト完全集合）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>グリーン関数 <InlineMath math="G = G_{P_c}" /> の等位集合 <InlineMath math="\{G<r\}" /> を考える。(1) では、<InlineMath math="0\in K" /> なので、<InlineMath math="G" /> の臨界点（<InlineMath math="\{P_c^n(0)\}" /> 上）が <InlineMath math="E" /> に現れず、ボエッチャー座標 <InlineMath math="\phi" /> が、解析接続により、<InlineMath math="E(P_c)\cup\{\infty\}" /> 全体から、<InlineMath math="\hat{\mathbb{C}}" /> の閉単位円板の外部への、等角写像に拡張される。したがって、<InlineMath math="\hat{\mathbb{C}}\setminus K" /> は単連結で、コンパクト集合 <InlineMath math="K" /> は連結である。(2) では、<InlineMath math="0" /> が脱出するので、<InlineMath math="r = G(c)" /> の等位線は、<InlineMath math="P_c^{-1}" /> により、<InlineMath math="r/2" /> の等位集合の2つの互いに素な閉領域に分かれる。この分割を繰り返して、各段階の閉領域の直径が <InlineMath math="0" /> に収束する（双曲性による）ので、<InlineMath math="K" /> はカントール集合になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的なパラメータで、ジュリア集合の形を確認します。</p>

            <ContentBox type="example" title="Example 9.3-2 (パラメータによる形の違い)">
                <p><InlineMath math="c = 0" /> では軌道 <InlineMath math="0,0,\ldots" /> が有界で、<InlineMath math="J" /> は単位円周（連結）である。<InlineMath math="c = -1" /> では、<InlineMath math="0\to-1\to0" /> が周期2の超吸引的サイクルで、<InlineMath math="J" /> は連結である。<InlineMath math="c = i" /> では、<InlineMath math="0\to i\to-1+i\to-i\to-1+i" /> となり、軌道は有界で、<InlineMath math="J" /> は連結である。一方、<InlineMath math="c = 1" /> では、<InlineMath math="0,1,2,5,26,\ldots" /> と発散するので、<InlineMath math="|c| = 1<2" /> でも、<InlineMath math="J" /> はカントール集合である。<InlineMath math="|c|>2" /> では、Proposition 9.3-4 により、常にカントール集合である。</p>
            </ContentBox>

            <Figure label="Figure 9.3-1" caption={<>パラメータによるジュリア集合の違い。</>}>
                <Fig9_3_2 />
            </Figure>

            <p className="leading-relaxed">この二分法が、次節のマンデルブロ集合の定義の基礎になります。</p>

            <ContentBox type="remark" title="ジュリア集合の2つの姿">
                <p>連結なジュリア集合は、<InlineMath math="c" /> によって、円周に近い曲線（<InlineMath math="c" /> が <InlineMath math="0" /> の近く）、2つの円板を接する形（<InlineMath math="c = -1" />）、樹枝状の形（<InlineMath math="c = i" />）など、さまざまな形をとります。一方、連結でないジュリア集合は、塵のようなカントール集合です。この2つの場合の境目にあたるのが、臨界点の軌道が発散するか否かという、単純な基準です。これは、一般に、各吸引的な周期軌道の吸引領域が、臨界点を含むという、ファトゥの定理の反映です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多項式では、軌道が有界な点の集合 <InlineMath math="K(P)" /> はコンパクトで、ジュリア集合はその境界である（Definition 9.3-1、Proposition 9.3-1、Proposition 9.3-2）。</li>
                    <li>グリーン関数とボエッチャー座標は、<InlineMath math="\infty" /> の近くで、写像を標準形にする（Proposition 9.3-3、Theorem 9.3-1）。</li>
                    <li><InlineMath math="z^2+c" /> では、臨界点 <InlineMath math="0" /> の軌道が有界ならジュリア集合は連結で、発散するならカントール集合である（Theorem 9.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
