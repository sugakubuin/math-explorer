import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MDSPropertyOfReedSolomonCodes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§6.1 で、RS 符号の最小距離が <InlineMath math="n - k + 1" /> であることを、多項式の根の個数から示しました。シングルトン限界（Theorem 3.2-1）により、これは、最小距離の上限に一致します。つまり、RS 符号は MDS 符号（Definition 3.2-1）です。</p>

            <p className="leading-relaxed">この節では、同じことを、生成行列の言葉で言い直します。MDS 符号は、生成行列の任意の <InlineMath math="k" /> 列が一次独立である符号として特徴づけられます（Proposition 3.2-1）。RS 符号では、これが、ヴァンデルモンドの行列式の非零性そのものになります。そのうえで、MDS 性から、補間による情報の復元と、誤り訂正の能力を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">MDS 性</h2>

            <ContentBox type="theorem" title="Theorem 6.2-1 (RS 符号は MDS 符号)">
                <p><InlineMath math="\mathrm{RS}_q(n, k)" /> は MDS 符号である。すなわち、生成行列 <InlineMath math="G" /> の任意の <InlineMath math="k" /> 列は一次独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> の列を、評価点の添字 <InlineMath math="j_1 < \cdots < j_k" /> で選ぶと、その <InlineMath math="k \times k" /> 小行列は、<InlineMath math="a_{j_1}, \ldots, a_{j_k}" /> のヴァンデルモンド行列である。評価点は相異なるので、Lemma 5.3-1 により、行列式は 0 でなく、<InlineMath math="k" /> 列は一次独立である。これは、Proposition 3.2-1 の MDS 符号の特徴づけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-1 ([4, 2, 3]_5 符号の小行列式)">
                <p>評価点 <InlineMath math="1, 2, 3, 4" /> の <InlineMath math="\mathbb{F}_5" /> 上の符号で、<InlineMath math="G = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 \end{pmatrix}" /> である。2 列を選んだ小行列式は、評価点の差 <InlineMath math="a_j - a_i" /> に等しい。</p>
                <BlockMath math="\begin{aligned} (1, 2): 1, \quad (1, 3): 2, \quad (1, 4): 3, \\ (2, 3): 1, \quad (2, 4): 2, \quad (3, 4): 1 \end{aligned}" />
                <p>6 通りの <InlineMath math="2 \times 2" /> 小行列式は、すべて 0 でない。</p>
            </ContentBox>

            <p className="leading-relaxed">MDS 符号では、重みの分布も、パラメータだけから決まります。ここでは、最小重みの符号語の個数を求めます。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (最小重みの符号語の個数)">
                <p><InlineMath math="[n, k, d]_q" /> の MDS 符号（<InlineMath math="d = n - k + 1" />）で、重み <InlineMath math="d" /> の符号語の個数は、次のとおりである。</p>
                <BlockMath math="A_d = (q - 1) \binom{n}{d}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どの <InlineMath math="k - 1" /> 個の座標の集合 <InlineMath math="T" /> についても、<InlineMath math="T" /> で 0 になる符号語の全体は、部分空間である。MDS 符号では、任意の <InlineMath math="k" /> 座標が情報集合なので、<InlineMath math="T" /> に 1 つ座標を加えた <InlineMath math="k" /> 座標での値が、符号語を決める。したがって、<InlineMath math="T" /> で 0 になる符号語は、その座標の値だけで決まる 1 次元の空間で、定数倍を除いて 1 つである。</p>
                <p className="mt-2">この符号語の重みは、<InlineMath math="d" /> 以上で、0 になる座標は <InlineMath math="k - 1" /> 個以上である。したがって、重みはちょうど <InlineMath math="d = n - k + 1" /> で、0 になる座標は、<InlineMath math="T" /> のちょうど <InlineMath math="k - 1" /> 個である。重み <InlineMath math="d" /> の符号語は、0 でない座標の集合（大きさ <InlineMath math="d" />）、すなわち 0 になる座標の集合（大きさ <InlineMath math="k - 1" />）で決まり、その選び方は <InlineMath math="\binom{n}{d} = \binom{n}{k - 1}" /> 通りである。各集合に、0 でない定数倍が <InlineMath math="q - 1" /> 通りあるので、<InlineMath math="A_d = (q - 1)\binom{n}{d}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-2 ([4, 2, 3]_5 符号の重み分布)">
                <p><InlineMath math="n = 4,\ k = 2,\ d = 3,\ q = 5" /> なので、重み 3 の符号語は <InlineMath math="A_3 = 4 \cdot \binom{4}{3} = 16" /> 個である。符号語の全体は <InlineMath math="5^2 = 25" /> 個で、重み 0 のものが 1 個なので、残りの <InlineMath math="25 - 1 - 16 = 8" /> 個は重み 4 である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">補間による復元と誤り訂正能力</h2>

            <p className="leading-relaxed">RS 符号の符号語は、次数が <InlineMath math="k" /> 未満の多項式の値です。次数 <InlineMath math="k - 1" /> 以下の多項式は、<InlineMath math="k" /> 個の点での値から、ラグランジュの補間で、一意に決まります。この補間が、符号語の復元の基礎になります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (補間による復元と訂正能力)">
                <p><InlineMath math="\mathrm{RS}_q(n, k)" /> の符号語は、任意の <InlineMath math="k" /> 個の座標の値から、ラグランジュの補間により、一意に復元できる。また、この符号は、次の訂正ができる。</p>
                <p>(1) <InlineMath math="n - k" /> 個以下の消失。</p>
                <p>(2) <InlineMath math="\lfloor (n - k)/2 \rfloor" /> 個以下の誤り。</p>
                <p>(3) <InlineMath math="s" /> 個の消失と <InlineMath math="e" /> 個の誤りが同時にある場合で、<InlineMath math="s + 2e \le n - k" /> のとき。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相異なる <InlineMath math="k" /> 点 <InlineMath math="a_{j_1}, \ldots, a_{j_k}" /> での値 <InlineMath math="b_1, \ldots, b_k" /> に対し、次数 <InlineMath math="k" /> 未満の多項式で、<InlineMath math="f(a_{j_i}) = b_i" /> となるものが、ラグランジュの補間で作れる。</p>
                <BlockMath math="f(x) = \sum_{i=1}^{k} b_i \prod_{l \ne i} \frac{x - a_{j_l}}{a_{j_i} - a_{j_l}}" />
                <p>2 つの補間多項式の差は、次数 <InlineMath math="k" /> 未満で、<InlineMath math="k" /> 個の根をもつので 0 であり、補間は一意である。</p>
                <p className="mt-2">消失と誤りの訂正は、最小距離 <InlineMath math="d = n - k + 1" /> に対して、Proposition 1.3-2 がそのまま使える。<InlineMath math="s + 2e < d" />、すなわち <InlineMath math="s + 2e \le n - k" /> であれば、訂正できる。(1) は <InlineMath math="s \le n - k,\ e = 0" />、(2) は <InlineMath math="s = 0,\ 2e \le n - k" /> の場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.2-3 ([4, 2, 3]_5 符号の補間)">
                <p>評価点 <InlineMath math="1, 2, 3, 4" /> の符号で、座標 2 と 4 の値が <InlineMath math="0" /> と <InlineMath math="4" />（他は消失）と分かっているとする。<InlineMath math="f(x) = b_0 + b_1 x" /> として、<InlineMath math="f(2) = 0" />、<InlineMath math="f(4) = 4" /> である。</p>
                <p className="mt-2">傾きは <InlineMath math="b_1 = (4 - 0)/(4 - 2) = 2" /> で、<InlineMath math="f(2) = b_0 + 4 = 0" /> から <InlineMath math="b_0 = -4 = 1" /> である。したがって <InlineMath math="f = 1 + 2x" /> で、符号語は <InlineMath math="(f(1), \ldots, f(4)) = (3, 0, 2, 4)" /> と復元される。これは、Example 6.1-1 の符号語に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="MDS 予想とリード＝ソロモン符号の応用">
                <p>RS 符号の符号長は、<InlineMath math="q + 1" /> までです。一般の MDS 符号でも、<InlineMath math="k" /> が小さい範囲では、符号長が <InlineMath math="q + 1" /> を超えられないと予想されています（MDS 予想。§3.2 の Remark）。</p>
                <p>RS 符号は、CD の誤り訂正（CIRC 符号）、QR コード、衛星通信、および RAID 6 や分散ストレージのデータ復元に使われています。分散ストレージでは、データを <InlineMath math="n" /> か所に分け、任意の <InlineMath math="k" /> か所から全データを復元できるようにします。これは、Theorem 6.2-2 の補間による復元そのものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、RS 符号が MDS 符号であることを、ヴァンデルモンドの行列式で示し、補間による復元と訂正能力を導きました。次の節では、RS 符号が、BCH 符号の特別な場合として、巡回符号であることを示します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>RS 符号は MDS 符号で、生成行列の任意の <InlineMath math="k" /> 列が一次独立である（Theorem 6.2-1）。</li>
                    <li>MDS 符号の最小重みの符号語は <InlineMath math="(q - 1)\binom{n}{d}" /> 個である（Proposition 6.2-1）。</li>
                    <li>任意の <InlineMath math="k" /> 座標から補間で復元でき、<InlineMath math="s + 2e \le n - k" /> の消失と誤りを訂正できる（Theorem 6.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
