import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HausdorffSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                分離公理の中で最も有名かつ重要なのが、この<strong>ハウスドルフ空間 (T2 空間)</strong> です。
                「異なる2点を、<u>互いに重ならない</u>開集合で完全に引き離せる」という性質は、極限の一意性を保証するなど、解析学を位相空間の上で展開する際の必須条件となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハウスドルフ空間の定義</h2>


            <p>
                T1 空間よりさらに強い分離性として、異なる2点を開集合で分離できるという条件を定義します。
            </p>
            <ContentBox type="definition" title="Definition 6.2-1 (ハウスドルフ空間 / T2 空間)">
                <p>
                    位相空間 <InlineMath math="X" /> が <strong>ハウスドルフ空間 (Hausdorff space)</strong> または <strong>T2 空間</strong> であるとは、
                    任意の相異なる2点 <InlineMath math="x, y \in X" /> に対し、
                    <InlineMath math="x \in U" />, <InlineMath math="y \in V" /> かつ <strong><InlineMath math="U \cap V = \emptyset" /></strong>
                    を満たす開集合 <InlineMath math="U, V" /> が存在することをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (ハウスドルフ空間の例)">
                <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                    <li><strong>距離空間</strong>：任意の相異なる2点 <InlineMath math="x, y" /> に対し、距離を <InlineMath math="d = d(x, y) > 0" /> とすれば、半径 <InlineMath math="d/2" /> の開球体どうしは交わりません。</li>
                    <li><strong>離散位相空間</strong>：各点が単独で開集合なので、当然分離可能です。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (ハウスドルフでない例：T1 との境界)">
                <p>
                    実数全体 <InlineMath math="\mathbb{R}" /> に <strong>余有限位相</strong> を入れた空間を考えます。
                </p>
                <ul className="list-disc list-inside mt-2 ml-4">
                    <li>任意の1点は閉集合なので <strong>T1</strong> です。</li>
                    <li>しかし、前セクションで見た通り、どんなに点を引き離そうとしても「開集合の共通部分が必ず無限集合になる」ため、交わらない開集合はとれません。</li>
                </ul>
                <p className="mt-2 text-sm">
                    このように、T1（1点が閉じている）だけでは、点どうしを「独立した近傍」で包み込むには不十分なのです。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の一意性</h2>

            <p>
                ハウスドルフ性が欠如している空間では、一つの点列が同時に複数の異なる点に収束してしまう、という奇妙な現象が起こり得ます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (極限の一意性)">
                <p>
                    ハウスドルフ空間において、収束する点列の極限はただ一つに定まる。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    点列 <InlineMath math="\{x_n\}" /> が 2つの異なる点 <InlineMath math="a, b" /> に収束すると仮定し、矛盾を導く。
                    <InlineMath math="a \neq b" /> であるから、ハウスドルフ性より <InlineMath math="a \in U, b \in V, U \cap V = \emptyset" /> なる開集合が存在する。
                </p>
                <ul className="list-disc list-inside mt-2 ml-4">
                    <li><InlineMath math="x_n \to a" /> より、ある番号 <InlineMath math="N_1" /> 以降のすべての <InlineMath math="n" /> で <InlineMath math="x_n \in U" /> である。</li>
                    <li><InlineMath math="x_n \to b" /> より、ある番号 <InlineMath math="N_2" /> 以降のすべての <InlineMath math="n" /> で <InlineMath math="x_n \in V" /> である。</li>
                </ul>
                <p className="mt-2">
                    したがって、<InlineMath math="n \geq \max(N_1, N_2)" /> なる <InlineMath math="n" /> に対しては <InlineMath math="x_n \in U \cap V" /> となるはずだが、
                    これは <InlineMath math="U \cap V = \emptyset" /> であることに矛盾する。
                    ゆえに、極限は一意的である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                ハウスドルフ空間でなければ、点列の極限が複数あることがあります。その例を見ます。
            </p>
            <ContentBox type="example" title="Example 6.2-3 (極限が一意でない例)">
                <p>無限集合 <InlineMath math="X" /> に余有限位相を入れ、相異なる点からなる点列 <InlineMath math="x_1, x_2, \dots" /> を考える。任意の点 <InlineMath math="x \in X" /> と <InlineMath math="x" /> を含む任意の開集合 <InlineMath math="U" /> について、<InlineMath math="X \setminus U" /> は有限集合であるから、<InlineMath math="x_n \notin U" /> となる <InlineMath math="n" /> は有限個しかない。したがって <InlineMath math="x_n" /> は <InlineMath math="X" /> の任意の点に収束する。余有限位相はハウスドルフでなく、Theorem 6.2-1 の結論が成り立たない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト部分集合と閉集合性</h2>


            <p>
                ハウスドルフ性の下では、コンパクト集合について強い性質が成り立ちます。
            </p>
            <ContentBox type="proposition" title="Proposition 6.2-1 (ハウスドルフ空間のコンパクト部分集合)">
                <p>
                    ハウスドルフ空間において、<strong>コンパクトな部分集合は必ず閉集合である</strong>。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="X" /> をハウスドルフ空間、<InlineMath math="K \subset X" /> をコンパクト部分集合とする。
                    <InlineMath math="X \setminus K" /> が開集合であることを示すため、任意の <InlineMath math="x \notin K" /> をとる。
                </p>
                <ul className="list-decimal list-inside space-y-2 mt-2 ml-4">
                    <li>各 <InlineMath math="y \in K" /> に対し <InlineMath math="x \neq y" /> なので、ハウスドルフ性より分離開集合 <InlineMath math="U_y \ni x, V_y \ni y, U_y \cap V_y = \emptyset" /> がとれる。</li>
                    <li>族 <InlineMath math="\{V_y\}_{y \in K}" /> は <InlineMath math="K" /> の開被覆である。<InlineMath math="K" /> のコンパクト性より、有限部分被覆 <InlineMath math="V_{y_1}, \dots, V_{y_k}" /> が存在する。</li>
                    <li><InlineMath math="U = U_{y_1} \cap \dots \cap U_{y_k}" /> とおくと、<InlineMath math="U" /> は <InlineMath math="x" /> を含む開集合であり、
                        かつ <InlineMath math="V = V_{y_1} \cup \dots \cup V_{y_k}" /> と重ならない（<InlineMath math="U \cap V = \emptyset" />）。</li>
                    <li><InlineMath math="K \subset V" /> なので、当然 <InlineMath math="U \cap K = \emptyset" /> すなわち <InlineMath math="U \subset X \setminus K" /> となる。</li>
                </ul>
                <p className="mt-2">
                    以上より、<InlineMath math="X \setminus K" /> は各点の近傍を含むため開集合である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                この命題の使い方を、具体的な例で見ます。
            </p>
            <ContentBox type="example" title="Example 6.2-4 (コンパクト集合は閉集合)">
                <p><InlineMath math="\mathbb{R}" /> はハウスドルフ空間であるから、Proposition 6.2-1 より、コンパクトな部分集合は閉集合である。たとえば <InlineMath math="[0, 1]" /> はコンパクトで閉集合である。対偶をとると、閉集合でない <InlineMath math="(0, 1]" /> はコンパクトでないことがわかる。</p>
            </ContentBox>

            <p>
                ハウスドルフ性は、積空間の対角集合を用いても特徴づけられます。この特徴づけから、連続写像の値が稠密な部分集合の上で決まるという結果が導かれます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (対角集合による特徴づけ)">
                <p>位相空間 <InlineMath math="X" /> がハウスドルフ空間であることは、対角集合 <InlineMath math="\Delta = \{ (x, x) \mid x \in X \}" /> が積空間 <InlineMath math="X \times X" /> の閉集合であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(<InlineMath math="\Longrightarrow" />) <InlineMath math="(x, y) \notin \Delta" />、すなわち <InlineMath math="x \neq y" /> とする。ハウスドルフ性より <InlineMath math="x \in U" />、<InlineMath math="y \in V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> がある。<InlineMath math="U \times V" /> は <InlineMath math="(x, y)" /> を含む開集合であり、<InlineMath math="(z, z) \in U \times V" /> ならば <InlineMath math="z \in U \cap V = \emptyset" /> となるから、<InlineMath math="U \times V \cap \Delta = \emptyset" /> である。よって <InlineMath math="X \times X \setminus \Delta" /> は開集合である。</p>
                <p className="mt-2">(<InlineMath math="\Longleftarrow" />) <InlineMath math="x \neq y" /> とすると <InlineMath math="(x, y) \notin \Delta" /> であり、<InlineMath math="\Delta" /> は閉集合であるから、Proposition 5.2-1 より <InlineMath math="(x, y) \in U \times V \subset (X \times X) \setminus \Delta" /> をみたす開集合 <InlineMath math="U, V" /> がある。<InlineMath math="z \in U \cap V" /> ならば <InlineMath math="(z, z) \in U \times V \cap \Delta" /> となり矛盾するから、<InlineMath math="U \cap V = \emptyset" /> である。よって <InlineMath math="X" /> はハウスドルフである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                ハウスドルフ空間では、対角集合が閉集合になります。実数直線で確かめます。
            </p>
            <ContentBox type="example" title="Example 6.2-5 (実数直線の対角集合)">
                <p><InlineMath math="\mathbb{R}^2" /> の対角集合 <InlineMath math="\Delta = \{ (x, x) \}" /> は直線 <InlineMath math="y = x" /> であり、連続関数 <InlineMath math="(x, y) \mapsto x - y" /> の零点集合として閉集合である（Example 3.2-1）。これは <InlineMath math="\mathbb{R}" /> がハウスドルフであることと整合する。</p>
            </ContentBox>


            <p>
                連続写像が一致する点の集合についても、同様の性質が成り立ちます。
            </p>
            <ContentBox type="proposition" title="Proposition 6.2-3 (連続写像の一致集合)">
                <p><InlineMath math="X" /> を位相空間、<InlineMath math="Y" /> をハウスドルフ空間とし、<InlineMath math="f, g: X \to Y" /> を連続写像とする。このとき <InlineMath math="\{ x \in X \mid f(x) = g(x) \}" /> は <InlineMath math="X" /> の閉集合である。特に、<InlineMath math="f" /> と <InlineMath math="g" /> が <InlineMath math="X" /> の稠密な部分集合 <InlineMath math="D" /> 上で一致するならば、<InlineMath math="f = g" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h: X \to Y \times Y" />、<InlineMath math="h(x) = (f(x), g(x))" /> とおく。Theorem 5.2-1 より <InlineMath math="h" /> は連続である。<InlineMath math="\{ x \mid f(x) = g(x) \} = h^{-1}(\Delta_Y)" /> であり、Proposition 6.2-2 より <InlineMath math="\Delta_Y" /> は閉集合であるから、<InlineMath math="h^{-1}(\Delta_Y)" /> は閉集合である（Theorem 3.2-1 (2)）。</p>
                <p className="mt-2"><InlineMath math="f, g" /> が稠密な部分集合 <InlineMath math="D" /> 上で一致すれば、この閉集合は <InlineMath math="D" /> を含むので、<InlineMath math="D" /> の閉包 <InlineMath math="\overline{D} = X" /> を含む。よって <InlineMath math="f = g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                この性質を使って、連続関数が一部の点の値で決まる例を見ます。
            </p>
            <ContentBox type="example" title="Example 6.2-6 (有理数上の値で決まる連続関数)">
                <p>連続関数 <InlineMath math="f, g: \mathbb{R} \to \mathbb{R}" /> が、すべての有理数 <InlineMath math="q" /> で <InlineMath math="f(q) = g(q)" /> をみたすならば、<InlineMath math="\mathbb{Q}" /> は <InlineMath math="\mathbb{R}" /> で稠密であるから、Proposition 6.2-3 より <InlineMath math="f = g" /> である。たとえば、<InlineMath math="f(x) + f(y) = f(x + y)" /> をみたす連続関数は、<InlineMath math="f(1)" /> の値で決まる。</p>
            </ContentBox>


            <p>
                ハウスドルフ性が必要な理由を、反例を通して整理します。
            </p>
            <ContentBox type="remark" title="反例の重要性">
                <p>Proposition 6.2-1 では、ハウスドルフ性を仮定から外すことはできません。無限集合 <InlineMath math="X" /> に余有限位相を入れた空間は T1 ですがハウスドルフでなく、そこでは任意の部分集合がコンパクトになります。実際、部分集合 <InlineMath math="K" /> の開被覆から、空でない1つの開集合 <InlineMath math="U_0" /> を選ぶと、<InlineMath math="K \setminus U_0" /> は有限集合であるから、残りの点を覆う有限個の開集合を加えれば有限部分被覆が得られます。一方、余有限位相の閉集合は有限集合か <InlineMath math="X" /> 全体だけですから、無限な真部分集合はコンパクトであっても閉集合ではありません。</p>
            </ContentBox>

            {/* まとめ */}
            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ハウスドルフ (T2) 空間</strong>：相異なる2点を、交わらない開集合で完全に分離できる。</li>
                    <li>極限値がただ一つに定まるための十分条件である。</li>
                    <li>ハウスドルフ空間であれば、コンパクトな集合は必ず閉じる。</li>
                    <li>ハウスドルフ空間では、対角集合は閉集合であり、連続写像は稠密な部分集合上の値で決まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
