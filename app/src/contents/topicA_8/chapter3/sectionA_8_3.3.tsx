import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function SolvingPolynomialSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">連立方程式の解が有限個のとき、辞書式順序のグレブナー基底は、連立一次方程式を階段形にしたガウスの消去法の結果とよく似た、三角形の形になります。最後の変数だけの多項式から始めて、その根を 1 つずつ前の方程式に代入していけば、すべての解が求まります。</p>

            <p className="leading-relaxed">この節では、まず、解が有限個であることに対応する「零次元イデアル」を定義し、それを特徴づけます。次に、解の延長定理を証明して、後ろの変数の解が、つねに前の変数の解に延ばせる条件を確かめます。最後に、具体的な連立方程式を、グレブナー基底と逆代入で解きます。以下、<InlineMath math="K" /> は体で、<InlineMath math="V(I) = \{a \in K^n : f(a) = 0\ (f \in I)\}" /> は <InlineMath math="I" /> の零点集合とし、辞書式順序 <InlineMath math="x_1 > \cdots > x_n" /> を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零次元イデアル</h2>

            <p className="leading-relaxed">連立方程式の解が有限個であることは、剰余環が有限次元であることと対応します。この性質を持つイデアルを、零次元イデアルといいます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (零次元イデアル)">
                <p>イデアル <InlineMath math="I \subset K[x_1, \ldots, x_n]" /> の剰余環 <InlineMath math="K[x_1, \ldots, x_n]/I" /> が、<InlineMath math="K" /> 上のベクトル空間として有限次元であるとき、<InlineMath math="I" /> を<b>零次元イデアル（zero-dimensional ideal）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (零次元イデアルの例)">
                <p><InlineMath math="I = \langle x - z,\ y - 2z^2,\ 4z^4 + 2z^2 - 1 \rangle" /> を、辞書式順序 <InlineMath math="x > y > z" /> で考える。生成元の先頭項 <InlineMath math="x, y, 4z^4" /> は互いに素なので、Proposition 2.2-1 により、この 3 元はグレブナー基底である。割り算の余りは、<InlineMath math="x, y, z^4" /> で割り切れない項、すなわち <InlineMath math="1, z, z^2, z^3" /> の一次結合で、Corollary 2.1-1 により、これらの一次結合が <InlineMath math="I" /> に属するのは 0 のときだけである。したがって、<InlineMath math="K[x, y, z]/I" /> は <InlineMath math="1, z, z^2, z^3" /> を基底とする、次元 4 の空間で、<InlineMath math="I" /> は零次元である。</p>
            </ContentBox>

            <p className="leading-relaxed">零次元であることは、各変数が満たす 1 変数の方程式が存在することと同値です。また、先頭項イデアルが、各変数の累乗を含むことでも特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (零次元イデアルの特徴づけ)">
                <p><InlineMath math="I \subset K[x_1, \ldots, x_n]" /> について、次の 3 条件は同値である。</p>
                <p>(a) <InlineMath math="I" /> は零次元である。</p>
                <p className="mt-2">(b) 各 <InlineMath math="i" /> について、<InlineMath math="I \cap K[x_i] \ne \{0\}" /> である。</p>
                <p className="mt-2">(c) 各 <InlineMath math="i" /> について、ある <InlineMath math="m_i \ge 1" /> で <InlineMath math="x_i^{m_i} \in \langle \mathrm{LT}(I) \rangle" /> である。</p>
                <p className="mt-2">さらに、このとき <InlineMath math="V(I)" /> の元の個数は、<InlineMath math="\dim_K K[x_1, \ldots, x_n]/I" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(a) ならば (b)：剰余環が有限次元なので、<InlineMath math="1, x_i, x_i^2, \ldots" /> の類は一次従属で、<InlineMath math="\sum c_j x_i^j \in I" /> となる自明でない一次結合がある。</p>
                <p className="mt-2">(b) ならば (c)：<InlineMath math="p \in I \cap K[x_i]" /> を 0 でないものとする。<InlineMath math="p" /> の項は <InlineMath math="x_i" /> の累乗なので、先頭項は <InlineMath math="c\, x_i^m" /> の形で、<InlineMath math="x_i^m \in \langle \mathrm{LT}(I) \rangle" /> である。</p>
                <p className="mt-2">(c) ならば (a)：任意の <InlineMath math="f" /> は、グレブナー基底で割ると、<InlineMath math="I" /> を法として、先頭項イデアルに属さない単項式の一次結合に等しい。(c) により、そのような単項式 <InlineMath math="x^\alpha" /> は、すべての <InlineMath math="i" /> について <InlineMath math="\alpha_i < m_i" /> を満たし、有限個しかない。したがって剰余環は、有限個の類で張られ、有限次元である。</p>
                <p className="mt-2">最後の主張：<InlineMath math="V(I)" /> の相異なる点 <InlineMath math="a^{(1)}, \ldots, a^{(r)}" /> を取る。評価写像 <InlineMath math="f \mapsto f(a^{(j)})" /> は、<InlineMath math="I" /> の元で 0 になるので、剰余環上の線形写像 <InlineMath math="\mathrm{ev}_j" /> を定める。各 <InlineMath math="j" /> について、他の点 <InlineMath math="a^{(i)}" />（<InlineMath math="i \ne j" />）と座標が異なる成分 <InlineMath math="c_i" /> を選び、<InlineMath math="\displaystyle h_j = \prod_{i \ne j} (x_{c_i} - a^{(i)}_{c_i}) / (a^{(j)}_{c_i} - a^{(i)}_{c_i})" /> とおくと、<InlineMath math="h_j(a^{(i)}) = \delta_{ij}" /> である。<InlineMath math="\sum \lambda_j \mathrm{ev}_j = 0" /> に <InlineMath math="h_l" /> を代入すると <InlineMath math="\lambda_l = 0" /> となるので、<InlineMath math="\mathrm{ev}_1, \ldots, \mathrm{ev}_r" /> は一次独立で、<InlineMath math="r" /> は剰余環の次元以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の延長定理</h2>

            <p className="leading-relaxed">グレブナー基底の最後の変数の方程式を解いたら、その解を、残りの方程式に代入して、次の変数の方程式を解いていきます。この手順が、いつも成功するかを確かめます。解が前の変数に延びない場合があるのでは、という疑問に答えるのが、解の延長定理です。証明で使うのは、有限生成加群についての、次の補題です。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (行列式のトリック)">
                <p><InlineMath math="R" /> を可換環、<InlineMath math="\mathfrak{a}" /> をそのイデアル、<InlineMath math="M" /> を有限生成 <InlineMath math="R" /> 加群とする。<InlineMath math="\mathfrak{a} M = M" /> ならば、<InlineMath math="b - 1 \in \mathfrak{a}" /> を満たす <InlineMath math="b \in R" /> で、<InlineMath math="b M = 0" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> の生成元を <InlineMath math="m_1, \ldots, m_s" /> とする。<InlineMath math="M = \mathfrak{a} M" /> より、各 <InlineMath math="\displaystyle m_i = \sum_j a_{ij} m_j" />（<InlineMath math="a_{ij} \in \mathfrak{a}" />）と書ける。行列 <InlineMath math="T = I - (a_{ij})" /> は <InlineMath math="T (m_1, \ldots, m_s)^T = 0" /> を満たす。左から <InlineMath math="T" /> の余因子行列を掛けると、<InlineMath math="\det(T)\, m_j = 0" />（すべての <InlineMath math="j" />）となる。<InlineMath math="\det T" /> は、<InlineMath math="\mathfrak{a}" /> を法として <InlineMath math="\det I = 1" /> に等しいので、<InlineMath math="b = \det T" /> が求めるものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">解の延長定理を、<InlineMath math="I" /> が <InlineMath math="x_1" /> について monic な元を含むという仮定のもとで証明します。この仮定は、零次元イデアルの辞書式順序のグレブナー基底では、いつも満たされます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (解の延長定理)">
                <p><InlineMath math="K" /> を代数閉体、<InlineMath math="I \subset K[x_1, \ldots, x_n]" />（<InlineMath math="n \ge 2" />）をイデアルとし、<InlineMath math="I_1 = I \cap K[x_2, \ldots, x_n]" /> とする。<InlineMath math="I" /> が、</p>
                <BlockMath math="x_1^N + c_{N-1}(x') x_1^{N-1} + \cdots + c_0(x') \qquad (N \ge 1,\ c_j \in K[x'])" />
                <p>の形の元を含むならば（<InlineMath math="x' = (x_2, \ldots, x_n)" />）、任意の <InlineMath math="c' \in V(I_1)" /> に対して、<InlineMath math="(c_1, c') \in V(I)" /> となる <InlineMath math="c_1 \in K" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = K[x']/I_1" />、<InlineMath math="M = K[x_1, \ldots, x_n]/I" /> とおく。<InlineMath math="I \cap K[x'] = I_1" /> なので、自然な写像 <InlineMath math="B \to M" /> は単射で、<InlineMath math="M" /> は <InlineMath math="B" /> 加群である。<InlineMath math="M" /> は <InlineMath math="x_1" /> の累乗で張られ、仮定の元により <InlineMath math="x_1^N" /> が低次の項の <InlineMath math="B" /> 係数の一次結合に等しいので、<InlineMath math="M" /> は <InlineMath math="1, x_1, \ldots, x_1^{N-1}" /> で生成される有限生成 <InlineMath math="B" /> 加群である。</p>
                <p className="mt-2"><InlineMath math="c' \in V(I_1)" /> での評価は、環の準同型 <InlineMath math="B \to K" /> を定め、その核を <InlineMath math="\mathfrak{m}" /> とする。<InlineMath math="1 \notin \mathfrak{m}" /> である。<InlineMath math="\mathfrak{m} M = M" /> と仮定すると、Lemma 3.3-1 により、<InlineMath math="b - 1 \in \mathfrak{m}" /> で <InlineMath math="b M = 0" /> となる <InlineMath math="b \in B" /> がある。<InlineMath math="b \cdot 1 = 0" /> が <InlineMath math="M" /> で成り立つが、<InlineMath math="B \to M" /> は単射なので <InlineMath math="b = 0" /> で、<InlineMath math="-1 \in \mathfrak{m}" /> となり、矛盾する。よって <InlineMath math="\mathfrak{m} M \ne M" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathfrak{m}" /> は <InlineMath math="x_j - c_j" />（<InlineMath math="j \ge 2" />）の類で生成される（<InlineMath math="c'" /> で 0 になる多項式は、これらの倍数の和）ので、<InlineMath math="M/\mathfrak{m} M = K[x_1, \ldots, x_n]/(I + \langle x_j - c_j \rangle)" /> である。<InlineMath math="x' = c'" /> を代入する写像で、これは <InlineMath math="K[x_1]/J" />（<InlineMath math="J = \{h(x_1, c') : h \in I\}" />）と同型で、<InlineMath math="M/\mathfrak{m} M \ne 0" /> から <InlineMath math="J \ne K[x_1]" /> である。<InlineMath math="J" /> は、monic で次数 <InlineMath math="N \ge 1" /> の元 <InlineMath math="f(x_1, c')" /> を含むので 0 でなく、<InlineMath math="J = \langle h \rangle" />（<InlineMath math="\deg h \ge 1" />）である。<InlineMath math="K" /> は代数閉体なので、<InlineMath math="h" /> の根 <InlineMath math="c_1" /> がある。すべての <InlineMath math="\varphi \in I" /> について、<InlineMath math="\varphi(x_1, c') \in J" /> は <InlineMath math="c_1" /> で 0 になるので、<InlineMath math="\varphi(c_1, c') = 0" /> で、<InlineMath math="(c_1, c') \in V(I)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、零次元イデアルの辞書式順序のグレブナー基底に適用します。各変数について、その変数の純粋な累乗を先頭項に持つ元がある（Theorem 3.3-1 の (c)）ので、仮定が満たされます。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (逆代入による解法)">
                <p><InlineMath math="K" /> を代数閉体、<InlineMath math="I \ne K[x_1, \ldots, x_n]" /> を零次元イデアル、<InlineMath math="G" /> を辞書式順序のグレブナー基底とし、<InlineMath math="I_l = I \cap K[x_{l+1}, \ldots, x_n]" /> とおく。このとき、各 <InlineMath math="k" /> について、<InlineMath math="V(I_k)" /> の任意の点は、<InlineMath math="V(I_{k-1})" /> の点に延びる。特に <InlineMath math="V(I) \ne \emptyset" /> で、<InlineMath math="V(I)" /> の点は、<InlineMath math="x_n" /> の根から始めて、<InlineMath math="x_{n-1}, \ldots, x_1" /> と順に求められる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-1 (c) により、<InlineMath math="x_k^m \in \langle \mathrm{LT}(G) \rangle" /> となり、ある <InlineMath math="g \in G" /> の先頭項が <InlineMath math="c\, x_k^j" /> の形になる。辞書式順序では、<InlineMath math="g" /> の他の項は、<InlineMath math="x_1, \ldots, x_{k-1}" /> を含まず、<InlineMath math="x_k" /> の次数が <InlineMath math="j" /> 未満であるか、<InlineMath math="x_k" /> の次数が <InlineMath math="j" /> でも先頭項より小さい。後者は、<InlineMath math="x_{k+1}, \ldots, x_n" /> を含む項で、先頭項より大きくなってしまうので起こらない。したがって <InlineMath math="g / c" /> は、<InlineMath math="I_{k-1} \subset K[x_k, \ldots, x_n]" /> の元で、<InlineMath math="x_k" /> について monic である。Theorem 3.3-2 を <InlineMath math="I_{k-1}" /> に適用すると、<InlineMath math="V(I_k)" /> の点は、<InlineMath math="V(I_{k-1})" /> に延びる。</p>
                <p className="mt-2"><InlineMath math="I_{n-1} = I \cap K[x_n]" /> は、0 でない 1 変数多項式 <InlineMath math="p" /> で生成され、<InlineMath math="I \ne K[x]" /> なので <InlineMath math="p" /> は定数でない。<InlineMath math="K" /> は代数閉体なので、<InlineMath math="p" /> に根があり、<InlineMath math="V(I_{n-1}) \ne \emptyset" /> である。ここから延長を繰り返せば、<InlineMath math="V(I)" /> の点が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連立方程式の解法</h2>

            <p className="leading-relaxed">具体的な連立方程式を、グレブナー基底と逆代入で解いてみましょう。解が有限個になる、球面、放物面、平面の交点です。</p>

            <ContentBox type="example" title="Example 3.3-2 (球面・放物面・平面の交点)">
                <p>連立方程式</p>
                <BlockMath math="x^2 + y^2 + z^2 = 1,\quad x^2 + z^2 = y,\quad x = z" />
                <p>を解く。<InlineMath math="I = \langle x^2 + y^2 + z^2 - 1,\ x^2 + z^2 - y,\ x - z \rangle" /> とする。<InlineMath math="x \equiv z" /> を使うと、第 2 式から <InlineMath math="y - 2z^2 \in I" /> が、第 1 式から <InlineMath math="y^2 + 2z^2 - 1 \equiv 4z^4 + 2z^2 - 1 \in I" /> が得られ、</p>
                <BlockMath math="I = \langle x - z,\ y - 2z^2,\ 4z^4 + 2z^2 - 1 \rangle" />
                <p>である。これは Example 3.3-1 のイデアルで、辞書式順序のグレブナー基底である。最後の式から、<InlineMath math="z^2 = (-1 \pm \sqrt{5})/4" /> である。実数解は <InlineMath math="z^2 = (\sqrt{5} - 1)/4 \approx 0.309" /> で、<InlineMath math="z = \pm 0.556" />。このとき <InlineMath math="y = 2z^2 = (\sqrt{5} - 1)/2 \approx 0.618" /> で、<InlineMath math="x = z" /> である。実数解は 2 個、残りの <InlineMath math="z^2 = (-1 - \sqrt{5})/4 < 0" /> の 2 個は複素数の解で、合計 4 個が、剰余環の次元 4 と一致する。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<><InlineMath math="x = z" /> を代入した、<InlineMath math="(z, y)" /> 平面の楕円 <InlineMath math="2z^2 + y^2 = 1" /> と放物線 <InlineMath math="y = 2z^2" />。2 つの実数解 <InlineMath math="z = \pm 0.556,\ y = 0.618" /> で交わる（Example 3.3-2）。</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">解を、数値的に求めるときは、剰余環での乗法の行列を使う方法もあります。<InlineMath math="z" /> 倍写像の行列の固有値が、解の <InlineMath math="z" /> 座標になります。</p>

            <ContentBox type="example" title="Example 3.3-3 (乗法の行列と固有値)">
                <p>Example 3.3-2 の剰余環の基底 <InlineMath math="1, z, z^2, z^3" /> で、<InlineMath math="z" /> 倍写像を考える。<InlineMath math="z \cdot 1 = z" />、<InlineMath math="z \cdot z = z^2" />、<InlineMath math="z \cdot z^2 = z^3" />、<InlineMath math="z \cdot z^3 = z^4 = 1/4 - z^2/2" /> なので、行列は</p>
                <BlockMath math="M_z = \begin{pmatrix} 0 & 0 & 0 & 1/4 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & -1/2 \\ 0 & 0 & 1 & 0 \end{pmatrix}" />
                <p>で、特性多項式は <InlineMath math="t^4 + t^2/2 - 1/4" />、つまり <InlineMath math="4t^4 + 2t^2 - 1" /> の定数倍である。固有値は、解の <InlineMath math="z" /> 座標 <InlineMath math="\pm 0.556" /> と、2 つの純虚数である。</p>
            </ContentBox>

            <p className="leading-relaxed">実際の計算では、この種の方法が、数値計算の安定性の面で、よく使われます。その周辺の話題を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (形状補題と数値的解法)">
                <p>一般の位置にある零次元イデアルでは、辞書式順序のグレブナー基底は、<InlineMath math="x_n" /> の多項式 1 つと、<InlineMath math="x_i - h_i(x_n)" /> の形の元 <InlineMath math="n - 1" /> 個からなる、という形状補題が成り立ちます。この場合、1 変数多項式の根を求めるだけで、すべての解が得られます。また、辞書式順序の計算は重いので、全次数逆辞書式順序で剰余環の乗法の行列を作り、その固有値と固有ベクトルから解を求める方法が、実際には広く使われます。解が実数かどうか、どの解が実数かの判定には、実代数幾何の方法を併用します。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、イデアルの根基と、零点集合との対応を調べます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>零次元イデアル：剰余環が有限次元。各変数の累乗が先頭項イデアルに入ることと同値で、零点は有限個。</li>
                    <li>解の延長定理：<InlineMath math="x_1" /> について monic な元を含むとき、<InlineMath math="V(I_1)" /> の点は <InlineMath math="V(I)" /> の点に延びる。</li>
                    <li>零次元イデアルの辞書式順序のグレブナー基底では、<InlineMath math="x_n" /> の根から始めて、順に逆代入して、すべての解が求まる。</li>
                    <li>剰余環の乗法の行列の固有値からも、解の座標が求まる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
