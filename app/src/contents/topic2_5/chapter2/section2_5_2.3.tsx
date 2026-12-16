import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DensitySeparability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ある集合が空間の中でどれくらい「広く分布しているか」を測る尺度として、<strong>稠密性 (Density)</strong> があります。
                また、可算な（番号負けができる程度の）稠密部分集合を持つ空間を<strong>可分空間 (Separable Space)</strong> と呼び、
                これは空間の「サイズ」を測る重要な指標となります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">稠密性の定義</h2>

            <p>
                集合の閉包が全体集合に一致するとき、その集合はその空間で「どこにでもある」状態にあります。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (稠密・疎集合)">
                <p>
                    位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> に対して：
                </p>
                <ul className="list-disc list-inside space-y-4 mt-4 ml-4">
                    <li>
                        <strong>稠密 (Dense)</strong>:<BlockMath math="\overline{A} = X" />が成り立つとき、<InlineMath math="A" /> は <InlineMath math="X" /> で稠密であるという。
                    </li>
                    <li>
                        <strong>疎集合 (Nowhere Dense)</strong>: <InlineMath math="\mathrm{Int}(\overline{A}) = \emptyset" /> となるとき、<InlineMath math="A" /> は疎集合であるという。
                        （どこにも稠密でない、という意味）
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (稠密と疎の例)">
                <ul className="list-disc list-inside space-y-2 mt-2 ml-4">
                    <li><strong>稠密な集合</strong>： <InlineMath math="\mathbb{R}" /> における有理数集合 <InlineMath math="\mathbb{Q}" /> は、<InlineMath math="\overline{\mathbb{Q}} = \mathbb{R}" /> なので稠密である。</li>
                    <li><strong>疎な集合</strong>： <InlineMath math="\mathbb{R}" /> における整数集合 <InlineMath math="\mathbb{Z}" /> は、<InlineMath math="\overline{\mathbb{Z}} = \mathbb{Z}" /> であり且つ <InlineMath math="\mathrm{Int}(\mathbb{Z}) = \emptyset" /> なので疎集合である。</li>
                </ul>
            </ContentBox>


            <p>
                稠密性を、開集合を用いた条件で言い換えられます。
            </p>
            <ContentBox type="proposition" title="Proposition 2.3-1 (稠密性の同値条件)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> について、<InlineMath math="A" /> が <InlineMath math="X" /> で稠密であることは、<InlineMath math="X" /> の空でないすべての開集合 <InlineMath math="U" /> について <InlineMath math="U \cap A \neq \emptyset" /> であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> が稠密、すなわち <InlineMath math="\overline{A} = X" /> とする。空でない開集合 <InlineMath math="U" /> から点 <InlineMath math="x \in U" /> をとると、<InlineMath math="x \in \overline{A}" /> であり、Proposition 2.2-2 (1) より <InlineMath math="x" /> を含む開集合 <InlineMath math="U" /> は <InlineMath math="A" /> と交わる。</p>
                <p className="mt-2">逆に、空でないすべての開集合が <InlineMath math="A" /> と交わるとする。任意の <InlineMath math="x \in X" /> と <InlineMath math="x" /> を含む任意の開集合 <InlineMath math="U" /> について、<InlineMath math="U \neq \emptyset" /> であるから <InlineMath math="U \cap A \neq \emptyset" /> である。Proposition 2.2-2 (1) より <InlineMath math="x \in \overline{A}" /> となり、<InlineMath math="\overline{A} = X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                この条件を使って、稠密かどうかを確認し、稠密でない反例も見ておきます。
            </p>
            <ContentBox type="example" title="Example 2.3-2 (稠密性の確認と反例)">
                <p><InlineMath math="\mathbb{R}" /> の通常の位相で、<InlineMath math="\mathbb{R} \setminus \mathbb{Q}" />（無理数全体）は稠密である。実際、空でない開集合は開区間を含み、開区間は無理数を含むので、空でない任意の開集合が <InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> と交わる。</p>
                <p className="mt-2">一方、整数全体 <InlineMath math="\mathbb{Z}" /> は稠密でない。開集合 <InlineMath math="(0.2, 0.8)" /> は空でないが <InlineMath math="\mathbb{Z}" /> と交わらない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可分空間</h2>

            <p>
                空間が巨大であっても、そのエッセンス（骨組み）を可算な集合で代表させることができれば、多くの議論が簡単になります。
            </p>

            <ContentBox type="definition" title="Definition 2.3-2 (可分空間)">
                <p>
                    位相空間 <InlineMath math="X" /> が<strong>可分 (Separable)</strong> であるとは、
                    <InlineMath math="X" /> の<strong>可算</strong>な稠密部分集合が存在することをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (有理数と実数)">
                <p>
                    実数全体の集合 <InlineMath math="\mathbb{R}" /> において、有理数全体の集合 <InlineMath math="\mathbb{Q}" /> は可算な稠密部分集合である。
                </p>
                <ul className="list-disc list-inside mt-2 ml-4">
                    <li>稠密性：任意の開区間 <InlineMath math="(a, b)" /> には必ず有理数が存在する（有理数の稠密性）。</li>
                    <li>可算性：有理数は自然数と 1 対 1 に対応づけられる（可算集合）。</li>
                </ul>
                <p className="mt-2">
                    したがって、<InlineMath math="\mathbb{R}" /> は可分空間である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (可分でない空間の検証)">
                <p>非可算集合 <InlineMath math="X" /> に離散位相を入れる。部分集合 <InlineMath math="D \subset X" /> について、<InlineMath math="X \setminus D" /> が空でなければ、その元 <InlineMath math="x" /> に対して <InlineMath math="\{x\}" /> は開集合で <InlineMath math="D" /> と交わらない。したがって <InlineMath math="D" /> が稠密であるためには <InlineMath math="D = X" /> でなければならない。<InlineMath math="X" /> は非可算であるから、可算な稠密部分集合は存在せず、<InlineMath math="X" /> は可分でない。</p>
                <p className="mt-2">一方、有限集合は有限集合自身が可算な稠密部分集合であるから、任意の位相について可分である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p>
                可分でない空間が存在することを、例で確かめます。
            </p>
            <ContentBox type="remark" title="可分でない空間の例">
                <p>
                    すべての空間が可分というわけではありません。例えば、非可算集合に離散位相（すべての 1 点集合を開集合とする）を入れた空間を考えます。
                    各点が独立した開集合なので、稠密であるためにはすべての点を含まなければなりませんが、それは可算ではありません。
                    このように、可分性は空間の「点と点の混ざり具合」や「解像度の限界」に関わる性質なのです。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「稠密性と可分性」の内容を、次にまとめます。続く §2.4 では「近傍と近傍系の定義」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>空間のすみずみまで広がっている（閉包が全体）集合を<strong>稠密</strong>という。</li>
                    <li>どんなに小さな開集合にも稠密集合の点が含まれる。</li>
                    <li><strong>可分空間</strong>とは、可算な稠密部分集合を持つ空間のことである。</li>
                    <li>実数は有理数という「骨組み」を持つため可分である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
