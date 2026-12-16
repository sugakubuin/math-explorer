import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_1_1 } from '../figures/Figures';

export default function KrullDimension() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ベクトル空間の大きさは、次元で測れました。環の大きさを測るのがクルル次元です。</p>

            <p className="leading-relaxed">点は <InlineMath math="0" /> 次元、曲線は <InlineMath math="1" /> 次元、曲面は <InlineMath math="2" /> 次元という直観があります。曲面の上には曲線があり、曲線の上には点があります。この入れ子の段数を、素イデアルの鎖の長さとして表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クルル次元</h2>

            <ContentBox type="definition" title="Definition 8.1-1 (クルル次元)">
                <p>素イデアルの真の増大列 <InlineMath math="\mathfrak{p}_0 \subsetneq \mathfrak{p}_1 \subsetneq \cdots \subsetneq \mathfrak{p}_n" /> を長さ <InlineMath math="n" /> の鎖という。鎖の長さの上限を <InlineMath math="A" /> の<b>クルル次元</b>といい、<InlineMath math="\dim A" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-1 (次元の例)">
                <p>(1) 体の次元は <InlineMath math="0" /> である。アルティン環の次元も <InlineMath math="0" /> である（Theorem 1.3-1）。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}" /> や、体でない単項イデアル整域の次元は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="k[x, y]" /> には鎖 <InlineMath math="(0) \subset (x) \subset (x, y)" /> があるので、<InlineMath math="\dim \geq 2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.1-1" caption={<><InlineMath math="k[x, y]" /> の素イデアルの鎖と、その零点の集合</>}>
                <Fig8_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整拡大の次元</h2>

            <p className="leading-relaxed">定義に慣れたら、次は計算です。まず、整拡大は次元を変えないことを示します。第2章の上昇定理と比較不能性が、そのまま使えます。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (整拡大の次元)">
                <p><InlineMath math="A \subset B" /> が整拡大ならば、次が成り立つ。</p>
                <BlockMath math="\dim B = \dim A" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> の鎖は、Theorem 2.3-1 と Theorem 2.3-2 により <InlineMath math="B" /> の鎖に持ち上がるので、<InlineMath math="\dim B \geq \dim A" /> である。<InlineMath math="B" /> の鎖の引き戻しは、Theorem 2.3-1 (2) により真の増大列なので、<InlineMath math="\dim A \geq \dim B" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式環の次元</h2>

            <p className="leading-relaxed">多項式環の次元が変数の個数に等しいことは、当然に見えて、証明には道具が必要です。超越次数、つまり代数的に独立な元の最大個数を使います。</p>

            <ContentBox type="definition" title="Definition 8.1-2 (超越次数)">
                <p>体の拡大 <InlineMath math="L/k" /> の元 <InlineMath math="t_1, \ldots, t_n" /> が、<InlineMath math="0" /> でない多項式の関係をもたないとき、<InlineMath math="k" /> 上<b>代数的独立</b>という。<InlineMath math="L" /> が <InlineMath math="k(t_1, \ldots, t_n)" /> 上代数的となる代数的独立な組を<b>超越基底</b>といい、その個数を<b>超越次数</b> <InlineMath math="\mathrm{tr.deg}_k L" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.1-2 (超越次数の例)">
                <p><InlineMath math="k(x_1, \ldots, x_n)" /> の超越次数は <InlineMath math="n" /> である。<InlineMath math="k(x, y)" /> で <InlineMath math="y^2 = x^3 + 1" /> となる関数体では、<InlineMath math="y" /> が <InlineMath math="k(x)" /> 上代数的なので超越次数は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">超越次数が基底の選び方によらないことは、ベクトル空間の次元と同じように、元を入れ替える補題で示します。</p>

            <ContentBox type="lemma" title="Lemma 8.1-1 (超越次数の一意性)">
                <p><InlineMath math="L" /> が <InlineMath math="k(s_1, \ldots, s_m)" /> 上代数的で、<InlineMath math="t_1, \ldots, t_n \in L" /> が代数的独立ならば、<InlineMath math="n \leq m" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L" /> が <InlineMath math="k(t_1, \ldots, t_i, s_{i+1}, \ldots, s_m)" /> 上代数的とする。<InlineMath math="i < n" /> なら、<InlineMath math="t_{i+1}" /> の関係式には、<InlineMath math="t" /> の代数的独立性により、ある <InlineMath math="s_j" />（<InlineMath math="j > i" />）が現れる。すると <InlineMath math="s_j" /> は、<InlineMath math="s_j" /> を <InlineMath math="t_{i+1}" /> に替えた組の上で代数的で、<InlineMath math="L" /> もその上で代数的になる。<InlineMath math="n > m" /> なら <InlineMath math="L" /> は <InlineMath math="k(t_1, \ldots, t_m)" /> 上代数的となり、<InlineMath math="t_{m+1}" /> の独立性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">超越次数は、素イデアルで剰余をとると真に下がります。そのため、素イデアルの鎖の長さは超越次数を超えられません。</p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (アフィン整域の次元の上界)">
                <p><InlineMath math="R" /> を体 <InlineMath math="k" /> 上有限生成な整域とすると、次が成り立つ。</p>
                <BlockMath math="\dim R \leq \mathrm{tr.deg}_k \mathrm{Frac}(R)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素イデアル <InlineMath math="\mathfrak{q} \neq 0" /> で <InlineMath math="\mathrm{tr.deg} \, R/\mathfrak{q} < \mathrm{tr.deg} \, R" /> を示せば、鎖の長さは超越次数以下になる。等しいと仮定し <InlineMath math="d" /> とする。<InlineMath math="R/\mathfrak{q}" /> で代数的独立な像をもつ <InlineMath math="t_1, \ldots, t_d \in R" /> をとり、<InlineMath math="S = k[t_1, \ldots, t_d] \setminus \{ 0 \}" /> とおくと <InlineMath math="S \cap \mathfrak{q} = \emptyset" /> である。<InlineMath math="S^{-1}R" /> の元は体 <InlineMath math="k(t_1, \ldots, t_d)" /> 上代数的なので、<InlineMath math="S^{-1}R" /> はその体上整な整域で、Proposition 2.3-1 により体である。しかし <InlineMath math="S^{-1}\mathfrak{q}" /> は <InlineMath math="0" /> でない素イデアルで、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この上界と、変数を 1 つずつ加える具体的な鎖を組み合わせると、多項式環の次元が決まります。</p>

            <ContentBox type="corollary" title="Corollary 8.1-1 (多項式環の次元)">
                <p>体 <InlineMath math="k" /> 上の多項式環について、次が成り立つ。</p>
                <BlockMath math="\dim k[x_1, \ldots, x_n] = n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(0) \subset (x_1) \subset \cdots \subset (x_1, \ldots, x_n)" /> は長さ <InlineMath math="n" /> の鎖で、Theorem 8.1-2 により超える鎖はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次元が無限大のネーター環</h2>

            <p className="leading-relaxed">ネーター環は昇鎖条件をもつので、どの鎖も有限です。しかし、鎖の長さに上限がないことはあります。つまり次元は有限とは限りません。</p>

            <ContentBox type="theorem" title="Theorem 8.1-3 (永田の例)">
                <p>次元が無限大のネーター整域が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R = k[x_1, x_2, \ldots]" /> の変数を、大きさ <InlineMath math="1, 2, 3, \ldots" /> のブロック <InlineMath math="B_i" /> に分け、<InlineMath math="\mathfrak{p}_i = (B_i)" />、<InlineMath math="\displaystyle S = R \setminus \bigcup \mathfrak{p}_i" />、<InlineMath math="A = S^{-1}R" /> とする。</p>
                <p className="mt-2">まず、<InlineMath math="\displaystyle \bigcup \mathfrak{p}_i" /> に含まれるイデアル <InlineMath math="I \neq 0" /> はある <InlineMath math="\mathfrak{p}_i" /> に含まれる。<InlineMath math="0 \neq f \in I" /> を含む <InlineMath math="\mathfrak{p}_i" /> は有限個で、その番号の集合を <InlineMath math="F" /> とする。<InlineMath math="I" /> がどれにも含まれなければ、Lemma 3.1-2 により <InlineMath math="g \in I" /> でどの <InlineMath math="\mathfrak{p}_i" />（<InlineMath math="i \in F" />）にも入らないものがある。<InlineMath math="f" />、<InlineMath math="g" /> に現れないブロックの変数 <InlineMath math="z" /> をとると、<InlineMath math="f + z g \in I" /> はどの <InlineMath math="\mathfrak{p}_j" /> にも入らず、矛盾する。</p>
                <p className="mt-2">よって <InlineMath math="A" /> の極大イデアルは <InlineMath math="\mathfrak{p}_i A" /> である。<InlineMath math="A_{\mathfrak{p}_i A}" /> は、<InlineMath math="K_i" /> を他の変数の有理関数体とすると <InlineMath math="K_i[B_i]" /> の局所化で、ネーター環である。<InlineMath math="0" /> でない元は有限個の極大イデアルにしか入らないので、Theorem 4.4-4 により <InlineMath math="A" /> はネーター環である。<InlineMath math="K_i[B_i]_{(B_i)}" /> の次元は <InlineMath math="i" /> 以上なので、<InlineMath math="\dim A = \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この例から、次元の有限性には追加の条件が必要だとわかります。次の節で、局所環なら有限であることを示します。</p>

            <ContentBox type="remark" title="次元と超越次数">
                <p>体上有限生成な整域では、実は Theorem 8.1-2 の不等号は等号になります。これはネーターの正規化定理によるもので、代数幾何学で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、クルル次元を定義し、多項式環の次元を求めました。次の節では、方程式の個数と次元の関係を調べます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\dim A" /> は素イデアルの鎖の長さの上限である。</li>
                    <li>整拡大は次元を保つ。</li>
                    <li><InlineMath math="\dim k[x_1, \ldots, x_n] = n" /> である。</li>
                    <li>ネーター環でも次元が無限大になることがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
