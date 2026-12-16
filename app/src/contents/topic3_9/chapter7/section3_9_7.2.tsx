import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DefinitionOfUFD() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                算術の基本定理は、1 より大きい整数が素数の積にただ 1 通りに分解されることを主張します。一般の整域では単元倍や順序の違いがあるので、それらを除いて一意であることを要求します。この節では一意分解整域（UFD）を定義し、UFD であることが「既約元がすべて素元である」ことで特徴づけられることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意分解整域</h2>

            <p className="leading-relaxed">
                分解の存在と、同伴と並べ替えを除いた一意性の 2 つを要求します。整数の <InlineMath math="6 = 2 \cdot 3 = (-3) \cdot (-2)" /> のように、因子の順序を入れ替えたり、単元 <InlineMath math="-1" /> を因子に振り分けたりしても、本質的に同じ分解とみなします。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (一意分解整域)">
                <p>整域 <InlineMath math="D" /> が次の 2 条件を満たすとき、<InlineMath math="D" /> を<b>一意分解整域</b>（unique factorization domain、UFD）という。</p>
                <p className="mt-2">(1) <b>存在</b>：<InlineMath math="0" /> でも単元でもない任意の元は、有限個の既約元の積 <InlineMath math="p_1 p_2 \cdots p_r" /> に分解される。</p>
                <p className="mt-2">(2) <b>一意性</b>：<InlineMath math="p_1 \cdots p_r = q_1 \cdots q_s" />（<InlineMath math="p_i, q_j" /> は既約元）ならば <InlineMath math="r = s" /> であり、並べ替えると <InlineMath math="p_i \sim q_i" />（<InlineMath math="1 \leq i \leq r" />）となる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.2-1 (<InlineMath math="\mathbb{Z}" /> での一意性)</span>}>
                <p><InlineMath math="\mathbb{Z}" /> で <InlineMath math="12 = 2 \cdot 2 \cdot 3 = (-2) \cdot 2 \cdot (-3) = 3 \cdot (-2) \cdot (-2)" /> は見かけ上異なる分解であるが、いずれも 3 個の既約元の積で、並べ替えると対応する因子が同伴（<InlineMath math="2 \sim -2" />、<InlineMath math="3 \sim -3" />）になっている。算術の基本定理（整数論）は、<InlineMath math="\mathbb{Z}" /> が UFD であることを述べている。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.2-2 (<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> での 2 通りの分解)</span>}>
                <p><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> では</p>
                <BlockMath math="6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" />
                <p>である。ノルムはそれぞれ <InlineMath math="4, 9, 6, 6" /> で、ノルム <InlineMath math="2" /> や <InlineMath math="3" /> の元（<InlineMath math="a^2 + 5b^2 = 2, 3" />）は存在しないので、4 つの因子はすべて既約元である。単元は <InlineMath math="\pm 1" /> だけなので、<InlineMath math="2" /> はノルムの異なる <InlineMath math="1 \pm \sqrt{-5}" /> のどちらとも同伴でない。よって一意性 (2) が成り立たず、<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> は UFD でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素元による特徴づけ</h2>

            <p className="leading-relaxed">
                整数の素因数分解の一意性の証明では、素数 <InlineMath math="p" /> が積を割り切れば因子のどれかを割り切るという性質を使いました。一般の整域でも、一意性はちょうどこの性質と同値です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (UFD の特徴づけ)">
                <p>整域 <InlineMath math="D" /> が Definition 7.2-1 の存在条件 (1) を満たすとする。このとき、<InlineMath math="D" /> が UFD であるための必要十分条件は、<InlineMath math="D" /> の既約元がすべて素元であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>必要性。</b><InlineMath math="D" /> を UFD、<InlineMath math="p" /> を既約元とし、<InlineMath math="p \mid ab" /> とする。<InlineMath math="ab = pc" /> と書く。<InlineMath math="a" /> または <InlineMath math="b" /> が <InlineMath math="0" /> なら明らかで、単元なら <InlineMath math="p" /> は他方を割る。そうでなければ <InlineMath math="a, b" /> を既約元の積に分解し、<InlineMath math="c" /> も（単元でなければ）分解すると、<InlineMath math="ab = pc" /> の両辺は既約元の積になる（<InlineMath math="c" /> が単元なら <InlineMath math="pc" /> を 1 つの既約元とみる）。一意性より、<InlineMath math="p" /> は <InlineMath math="a" /> または <InlineMath math="b" /> の既約因子のどれかと同伴であり、<InlineMath math="p \mid a" /> または <InlineMath math="p \mid b" /> である。</p>
                <p className="mt-2"><b>十分性。</b>既約元がすべて素元であるとし、<InlineMath math="p_1 \cdots p_r = q_1 \cdots q_s" /> を既約元の積の等式とする。<InlineMath math="r" /> についての帰納法で一意性を示す。<InlineMath math="p_1" /> は素元で <InlineMath math="q_1 \cdots q_s" /> を割るので、素元の性質を繰り返し使うと、ある <InlineMath math="j" /> で <InlineMath math="p_1 \mid q_j" /> である。並べ替えて <InlineMath math="j = 1" /> とし、<InlineMath math="q_1 = p_1 u" /> と書く。<InlineMath math="q_1" /> は既約で <InlineMath math="p_1" /> は単元でないので、<InlineMath math="u" /> は単元であり <InlineMath math="p_1 \sim q_1" /> である。消去法則より</p>
                <BlockMath math="p_2 \cdots p_r = u\, q_2 \cdots q_s" />
                <p>である。<InlineMath math="r = 1" /> なら左辺は <InlineMath math="1" /> で、既約元は単元でないので <InlineMath math="s = 1" /> である。<InlineMath math="r \geq 2" /> なら <InlineMath math="s \geq 2" /> であり、<InlineMath math="uq_2" /> を 1 つの既約元とみて帰納法の仮定を適用すれば、<InlineMath math="r - 1 = s - 1" /> で残りの因子は並べ替えると同伴になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理から、既約元が素元でない例があれば UFD でないことが分かります。
            </p>

            <ContentBox type="example" title={<span>Example 7.2-3 (<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> が UFD でないことの再確認)</span>}>
                <p>Example 7.1-3 で、<InlineMath math="2" /> は <InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> の既約元だが素元でないことを示した。Theorem 7.2-1 の必要性より、<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> は UFD でない。これは Example 7.2-2 の直接の観察と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 7.2-2 の <InlineMath math="6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" /> では、既約元 <InlineMath math="2" /> が積 <InlineMath math="(1 + \sqrt{-5})(1 - \sqrt{-5})" /> を割り切るのに、どちらの因子も割り切りません。一意分解が壊れるのは、まさにこの「既約だが素でない」元があるためです。一意分解の破綻は、数学史上の重要な問題と関わっています。
            </p>

            <ContentBox type="remark" title="クンマーとフェルマーの最終定理">
                <p>19 世紀、ラメはフェルマーの最終定理 <InlineMath math="x^p + y^p = z^p" /> を、<InlineMath math="\zeta = e^{2\pi i/p}" /> を用いた分解 <InlineMath math="x^p + y^p = \prod (x + \zeta^k y)" /> によって証明しようとしました。しかしこの議論は <InlineMath math="\mathbb{Z}[\zeta]" /> での素因数分解の一意性を暗黙に仮定しており、一般には成り立ちません。クンマーはこれを補うために「理想数」を導入し、多くの <InlineMath math="p" /> についてフェルマーの最終定理を証明しました。これがイデアル論の起源です（§2.1、代数数論）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>UFD は、既約元の積への分解が存在し、同伴と並べ替えを除いて一意な整域である。</li>
                    <li><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> では <InlineMath math="6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" /> となり UFD でない。</li>
                    <li>分解が存在する整域では、UFD であることと既約元がすべて素元であることは同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
