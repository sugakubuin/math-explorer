import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function CycleIndex() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の例で固定点の個数を求めたとき、実際に使ったのは、各回転が頂点をどう入れ替えるかという情報だけでした。<InlineMath math="r^2" /> が固定する塗り分けが <InlineMath math="2^2" /> 通りだったのは、<InlineMath math="r^2" /> が頂点を <InlineMath math="\{1, 3\}" /> と <InlineMath math="\{2, 4\}" /> の2組に分けて入れ替えるからです。</p>

            <p className="leading-relaxed">このように、群の元が集合を入れ替える様子は、§1.4 の巡回分解で、サイクルの長さの並びとして記録できます。この節では、その記録を変数の単項式で表し、群全体で平均した多項式である巡回指標（じゅんかいしひょう）を定義します。次の節で示すポリアの計数定理は、塗り分けの数え上げのすべてを、この多項式への代入に帰着させます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">置換の型</h2>

            <p className="leading-relaxed">群 <InlineMath math="G" /> が有限集合 <InlineMath math="X" /> に作用しているとき、<InlineMath math="g \in G" /> を1つ固定すると、写像 <InlineMath math="x \mapsto g \cdot x" /> は <InlineMath math="X" /> の置換になります。<InlineMath math="x \mapsto g^{-1} \cdot x" /> が逆写像だからです。この置換を巡回分解して、長さごとにサイクルを数えます。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (置換の型)">
                <p>群 <InlineMath math="G" /> が <InlineMath math="m" /> 個の元からなる集合 <InlineMath math="X" /> に作用しているとする。<InlineMath math="g \in G" /> が定める <InlineMath math="X" /> の置換 <InlineMath math="x \mapsto g \cdot x" /> を巡回分解し（Proposition 1.4-1）、長さ <InlineMath math="k" /> のサイクルの個数を <InlineMath math="c_k(g)" /> とする。長さ1のサイクル、つまり固定点も数える。変数 <InlineMath math="z_1, \ldots, z_m" /> の単項式</p>
                <BlockMath math="z_1^{c_1(g)}z_2^{c_2(g)}\cdots z_m^{c_m(g)}" />
                <p>を、<InlineMath math="g" /> の <b>型（cycle type）</b>という。サイクルは <InlineMath math="X" /> を分割するので、<InlineMath math="\displaystyle\sum_{k}k\,c_k(g) = m" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (正方形の回転の型)">
                <p><InlineMath math="C_4" /> の頂点 <InlineMath math="\{1, 2, 3, 4\}" /> への作用を考える。<InlineMath math="r" /> は頂点 <InlineMath math="i" /> を頂点 <InlineMath math="i + 1" />（<InlineMath math="4" /> は <InlineMath math="1" />）に移す。</p>
                <BlockMath math="\begin{aligned} e &= (1)(2)(3)(4), & &\text{型 } z_1^4, \\ r &= (1\,2\,3\,4), & &\text{型 } z_4, \\ r^2 &= (1\,3)(2\,4), & &\text{型 } z_2^2, \\ r^3 &= (1\,4\,3\,2), & &\text{型 } z_4 \end{aligned}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">巡回指標の定義と計算</h2>

            <p className="leading-relaxed">型を群のすべての元について足し、群の位数で割ったものが巡回指標です。バーンサイドの補題の平均と同じ形になっていることに注意してください。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (巡回指標)">
                <p>有限群 <InlineMath math="G" /> が <InlineMath math="m" /> 個の元からなる集合 <InlineMath math="X" /> に作用しているとき、次の多項式を作用の <b>巡回指標（cycle index）</b>といい、<InlineMath math="Z(G)" /> または <InlineMath math="Z(G; z_1, \ldots, z_m)" /> と書く。<b>サイクル指標多項式</b>とも呼ばれる。</p>
                <BlockMath math="Z(G) = \frac{1}{|G|}\sum_{g \in G}z_1^{c_1(g)}z_2^{c_2(g)}\cdots z_m^{c_m(g)}" />
                <p>同じ群でも、作用する集合が違えば巡回指標は違う。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-2 (<InlineMath math="C_4" /> と <InlineMath math="D_4" />)</span>}>
                <p>(1) Example 4.3-1 より、<InlineMath math="C_4" /> の頂点への作用の巡回指標は次のとおりである。</p>
                <BlockMath math="Z(C_4) = \frac{1}{4}(z_1^4 + 2z_4 + z_2^2)" />
                <p className="mt-2">(2) <InlineMath math="D_4" /> では、4つの裏返しが加わる。対角線を軸とする裏返しは、たとえば <InlineMath math="(1)(3)(2\,4)" /> で型は <InlineMath math="z_1^2z_2" /> である。辺の中点を通る軸の裏返しは、たとえば <InlineMath math="(1\,2)(3\,4)" /> で型は <InlineMath math="z_2^2" /> である。それぞれ2つずつあるので、次を得る。</p>
                <BlockMath math="Z(D_4) = \frac{1}{8}(z_1^4 + 2z_4 + 3z_2^2 + 2z_1^2z_2)" />
            </ContentBox>

            <p className="leading-relaxed">正 <InlineMath math="n" /> 角形の回転の群 <InlineMath math="C_n" /> では、巡回指標を一般の <InlineMath math="n" /> で求められます。<InlineMath math="C_n" /> は、<InlineMath math="360^\circ/n" /> の回転 <InlineMath math="r" /> を用いて <InlineMath math="\{e, r, \ldots, r^{n-1}\}" /> と書ける群で、頂点 <InlineMath math="0, 1, \ldots, n-1" /> に作用します。答えには、§3.2 のオイラーの <InlineMath math="\phi" /> 関数が現れます。</p>

            <ContentBox type="proposition" title={<span>Proposition 4.3-1 (<InlineMath math="C_n" /> の巡回指標)</span>}>
                <p>正 <InlineMath math="n" /> 角形の頂点への <InlineMath math="C_n" /> の作用の巡回指標は、次のとおりである。</p>
                <BlockMath math="Z(C_n) = \frac{1}{n}\sum_{d \mid n}\phi(d)\,z_d^{n/d}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>頂点を <InlineMath math="0, 1, \ldots, n-1" /> とし、<InlineMath math="r^j" />（<InlineMath math="0 \le j \le n-1" />）は頂点 <InlineMath math="i" /> を、<InlineMath math="i + j" /> を <InlineMath math="n" /> で割った余りの頂点に移す。<InlineMath math="g = \gcd(j, n)" /> とする（<InlineMath math="\gcd(0, n) = n" />）。</p>
                <p className="mt-2">頂点 <InlineMath math="i" /> を含むサイクルは <InlineMath math="i, i + j, i + 2j, \ldots" /> で、その長さは <InlineMath math="tj" /> が <InlineMath math="n" /> の倍数となる最小の正の整数 <InlineMath math="t" /> である。<InlineMath math="n = gn'" />、<InlineMath math="j = gj'" /> とすると <InlineMath math="n'" /> と <InlineMath math="j'" /> は互いに素なので、<InlineMath math="n \mid tj" /> と <InlineMath math="n' \mid tj'" /> と <InlineMath math="n' \mid t" /> は同値である。よって長さは <InlineMath math="i" /> によらず <InlineMath math="n' = n/g" /> で、<InlineMath math="r^j" /> の型は <InlineMath math="z_{n/g}^{\,g}" /> である。</p>
                <p className="mt-2"><InlineMath math="d = n/g" /> とおくと、型は <InlineMath math="z_d^{n/d}" /> である。<InlineMath math="n/\gcd(j, n) = d" /> となる <InlineMath math="j" /> の個数を数える。これは <InlineMath math="\gcd(j, n) = n/d" /> となることで、<InlineMath math="j = (n/d)j'" /> と書いたとき <InlineMath math="0 \le j' \le d - 1" /> かつ <InlineMath math="\gcd(j', d) = 1" /> となることと同値である。そのような <InlineMath math="j'" /> は <InlineMath math="\phi(d)" /> 個ある（<InlineMath math="d = 1" /> のときは <InlineMath math="j' = 0" /> の1個）。和の法則より主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一般の <InlineMath math="n" /> の公式を、<InlineMath math="n = 6" /> で具体的に書き下します。</p>

            <ContentBox type="example" title={<span>Example 4.3-3 (<InlineMath math="C_6" />)</span>}>
                <p><InlineMath math="6" /> の約数は <InlineMath math="1, 2, 3, 6" /> で、<InlineMath math="\phi" /> の値は <InlineMath math="1, 1, 2, 2" /> である。よって次のようになる。</p>
                <BlockMath math="Z(C_6) = \frac{1}{6}(z_1^6 + z_2^3 + 2z_3^2 + 2z_6)" />
                <p><InlineMath math="z_2^3" /> は <InlineMath math="180^\circ" /> 回転、<InlineMath math="2z_3^2" /> は <InlineMath math="\pm 120^\circ" /> 回転、<InlineMath math="2z_6" /> は <InlineMath math="\pm 60^\circ" /> 回転に対応する。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-4 (<InlineMath math="S_3" />)</span>}>
                <p>対称群 <InlineMath math="S_3" /> の <InlineMath math="\{1, 2, 3\}" /> への作用を考える。恒等置換の型は <InlineMath math="z_1^3" />、3つの互換 <InlineMath math="(1\,2), (1\,3), (2\,3)" /> の型は <InlineMath math="z_1z_2" />、2つの長さ3のサイクルの型は <InlineMath math="z_3" /> である。</p>
                <BlockMath math="Z(S_3) = \frac{1}{6}(z_1^3 + 3z_1z_2 + 2z_3)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-5 (立方体の面への作用)">
                <p>立方体の回転の群 <InlineMath math="G" />（Example 4.1-5）の6つの面への作用を考える。回転は軸の種類で次のように分類できる。</p>
                <p className="mt-2">(1) 恒等変換（1個）：型 <InlineMath math="z_1^6" /></p>
                <p>(2) 向かい合う面の中心を通る軸（3本）のまわりの <InlineMath math="\pm 90^\circ" /> 回転（6個）：軸上の2面を固定し、残り4面を巡回させるので、型 <InlineMath math="z_1^2z_4" /></p>
                <p>(3) 同じ軸のまわりの <InlineMath math="180^\circ" /> 回転（3個）：型 <InlineMath math="z_1^2z_2^2" /></p>
                <p>(4) 向かい合う辺の中点を通る軸（6本）のまわりの <InlineMath math="180^\circ" /> 回転（6個）：型 <InlineMath math="z_2^3" /></p>
                <p>(5) 向かい合う頂点を通る軸（4本）のまわりの <InlineMath math="\pm 120^\circ" /> 回転（8個）：型 <InlineMath math="z_3^2" /></p>
                <p className="mt-2">個数の合計は <InlineMath math="1 + 6 + 3 + 6 + 8 = 24" /> で、Example 4.1-5 の位数と一致する。したがってこれで全部であり、次を得る。</p>
                <BlockMath math="\begin{aligned} Z(G) = \frac{1}{24}\bigl(&z_1^6 + 6z_1^2z_4 + 3z_1^2z_2^2 \\ &+ 6z_2^3 + 8z_3^2\bigr) \end{aligned}" />
            </ContentBox>

            <Figure label="Figure 4.3-1" caption="Example 4.3-5 の3種類の回転軸。面の中心を通る軸（左）、辺の中点を通る軸（中）、頂点を通る軸（右）">
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">図の3種類の軸は、それぞれ3本、6本、4本あります。たとえば頂点を通る軸のまわりに <InlineMath math="120^\circ" /> 回すと、その頂点に集まる3つの面が巡回し、反対側の頂点に集まる3つの面も巡回するので、型は <InlineMath math="z_3^2" /> になります。</p>

            <ContentBox type="remark" title="巡回指標を多変数のまま持つ利点">
                <p>バーンサイドの補題で軌道の個数を数えるだけなら、各元の固定点の個数がわかれば十分です。それでも巡回指標を多変数の多項式のまま持っておくのは、変数に何を代入するかで、異なる問いに一度に答えられるからです。次の節で見るように、すべての変数に色の数 <InlineMath math="k" /> を代入すれば <InlineMath math="k" /> 色の塗り分けの種類が、<InlineMath math="z_i" /> に <InlineMath math="b^i + w^i" /> を代入すれば、黒と白をそれぞれ何個使うかごとの種類が得られます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、群の元が集合を入れ替える様子を型として記録し、それを平均した巡回指標を定義しました。巡回群では、オイラーの <InlineMath math="\phi" /> 関数を使って一般の形で求まりました。次の節では、巡回指標に代入するだけで塗り分けを数えられることを主張する、ポリアの計数定理を証明します。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群の元 <InlineMath math="g" /> の型は、長さ <InlineMath math="k" /> のサイクルの個数 <InlineMath math="c_k(g)" /> を記録した単項式である</li>
                    <li>巡回指標 <InlineMath math="Z(G)" /> は、型を群全体で平均した多項式である</li>
                    <li>巡回群では <InlineMath math="\displaystyle Z(C_n) = \frac{1}{n}\sum_{d \mid n}\phi(d)z_d^{n/d}" /> である</li>
                    <li>立方体の面への作用の巡回指標は、3種類の回転軸の分類から求まる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
