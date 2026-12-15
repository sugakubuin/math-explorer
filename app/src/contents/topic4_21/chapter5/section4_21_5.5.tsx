import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421z } from '../figures/Figures';

export default function MorleyTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">代数閉体では、非可算の濃度を1つ指定すると、モデルは1つに決まりました。可算では超越次数の違うモデルが並んでいるのに、非可算になると1つに落ち着きます。実は、この現象は代数閉体だけの性質ではありません。</p>

            <p className="leading-relaxed">可算な理論が、どれか1つの非可算濃度で圏的なら、すべての非可算濃度で圏的になります。モーリーが1965年に証明したこの定理は、現代のモデル理論の出発点となりました。以下、<InlineMath math="T" /> は可算な言語の完全な理論で無限モデルをもつとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">圏性からオメガ安定へ</h2>

            <p className="leading-relaxed">まず、型を少なくしかもたないモデルを作ります。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (識別不能列)">
                <p>全順序集合 <InlineMath math="I" /> で番号づけた元の列 <InlineMath math="(a_i)_{i \in I}" /> が、<InlineMath math="A" /> 上<b>識別不能</b>（indiscernible）であるとは、<InlineMath math="A" /> の元を使う任意の式 <InlineMath math="\varphi" /> と、<InlineMath math="i_1 \lt \dots \lt i_n" />、<InlineMath math="j_1 \lt \dots \lt j_n" /> について、<InlineMath math="\varphi(a_{i_1}, \dots, a_{i_n})" /> と <InlineMath math="\varphi(a_{j_1}, \dots, a_{j_n})" /> の真偽が一致することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (有理数の順序)">
                <p>DLO のモデル <InlineMath math="\mathbb{Q}" /> では、任意の増加列は識別不能である。増加する添字の組の元は、同じ大小関係をもち、量化子消去により同じ型になるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">型を少なくしか実現しないモデルは、整列した識別不能列から作れます。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (可算個の型しか実現しないモデル)">
                <p>任意の無限基数 <InlineMath math="\kappa" /> に対し、大きさ <InlineMath math="\kappa" /> の <InlineMath math="T" /> のモデル <InlineMath math="\mathcal{M}" /> で、任意の可算な <InlineMath math="A \subseteq M" /> の上の型が可算個しか実現されないものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> に、各式の存在の証人を返す関数記号（スコーレム関数）を繰り返し加えた理論を <InlineMath math="T^s" /> とする。言語は可算のままで、どのモデルも <InlineMath math="T^s" /> のモデルに拡張でき、<InlineMath math="T^s" /> では部分構造が初等部分構造になる。定数 <InlineMath math="c_i" />（<InlineMath math="i \lt \kappa" />）を加え、<InlineMath math="c_i" /> が異なり識別不能であるという文をすべて足す。有限部分には有限個の式と有限個の定数しか現れない。<InlineMath math="T^s" /> の無限モデルの元の列をとり、増加する <InlineMath math="n" /> 組が有限個の式のどれを満たすかで色を塗り、ラムゼーの定理で単色の無限列をとれば、有限部分は満たせる。コンパクト性によりモデルがあり、<InlineMath math="c_i" /> の生成する部分構造を <InlineMath math="\mathcal{M}" /> とする。<InlineMath math="|M| = \kappa" /> である。</p>
                <p className="mt-2"><InlineMath math="A" /> は、可算個の添字の集合 <InlineMath math="J \subseteq \kappa" /> の元を使う項で書ける。<InlineMath math="\mathcal{M}" /> の元は <InlineMath math="t(c_{i_1}, \dots, c_{i_k})" /> の形で、その <InlineMath math="A" /> 上の型は、項 <InlineMath math="t" /> と、添字の <InlineMath math="J" /> との位置関係で決まる。<InlineMath math="\kappa" /> は整列順序なので、添字の位置は、それ以上の <InlineMath math="J" /> の最小の元が何か、およびそれに等しいかで定まり、可能な場合は可算個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整列順序を使うことが、証明のどこで効くかを確認します。</p>

            <ContentBox type="example" title="Example 5.5-2 (整列順序が効く理由)">
                <p><InlineMath math="J = \mathbb{N}" />、<InlineMath math="\kappa = \omega_1" /> とする。<InlineMath math="J" /> に属さない添字は、すべての <InlineMath math="J" /> の元より大きいので、位置は1通りである。実数の順序のように整列していない添字を使うと、切断が非可算個あり、この数え上げが成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">2つのモデルを比べることで、安定性の結論が出ます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (圏性とオメガ安定性)">
                <p><InlineMath math="T" /> がある非可算基数 <InlineMath math="\kappa" /> で <InlineMath math="\kappa" /> 圏的ならば、<InlineMath math="T" /> は <InlineMath math="\omega" /> 安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> が <InlineMath math="\omega" /> 安定でないとする。可算な <InlineMath math="A" /> の上に非可算個の型があるので、コンパクト性と下方定理により、<InlineMath math="\aleph_1" /> 個の型を実現する大きさ <InlineMath math="\kappa" /> のモデル <InlineMath math="\mathcal{N}" /> がある。一方、前の命題の大きさ <InlineMath math="\kappa" /> のモデル <InlineMath math="\mathcal{M}" /> は、可算な集合上に可算個の型しか実現しない。<InlineMath math="\kappa" /> 圏性により <InlineMath math="\mathcal{M} \cong \mathcal{N}" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の対偶を使うと、圏的でない理論が分かります。</p>

            <ContentBox type="example" title="Example 5.5-3 (順序の理論が圏的でない理由)">
                <p>DLO は <InlineMath math="\omega" /> 安定でないので、定理の対偶により、どの非可算濃度でも圏的でない。実際、<InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{Q} \times \mathbb{R}" />（辞書式順序）は大きさが等しいが、同型でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">飽和モデルと圏性の移行</h2>

            <p className="leading-relaxed">次に、大きさ <InlineMath math="\kappa" /> のモデルは飽和していることを使います。</p>

            <ContentBox type="proposition" title="Proposition 5.5-2 (可算の飽和性)">
                <p><InlineMath math="T" /> が <InlineMath math="\omega" /> 安定で <InlineMath math="\kappa" /> が非可算なら、大きさ <InlineMath math="\kappa" /> の <InlineMath math="\aleph_1" /> 飽和なモデルがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>大きさ <InlineMath math="\kappa" /> のモデル <InlineMath math="\mathcal{M}_0" /> から始め、長さ <InlineMath math="\omega_1" /> の初等鎖を作る。<InlineMath math="\omega" /> 安定な理論は <InlineMath math="\kappa" /> 安定なので、<InlineMath math="\mathcal{M}_i" /> 上の型は <InlineMath math="\kappa" /> 個である。大きさ <InlineMath math="\kappa" /> の初等拡大 <InlineMath math="\mathcal{M}_{i+1}" /> でそれらをすべて実現し、極限では合併をとる。合併 <InlineMath math="\mathcal{M}" /> の大きさは <InlineMath math="\kappa" /> である。（<InlineMath math="1" /> 型を実現すれば、<InlineMath math="n" /> 型は1元ずつ実現できる。）可算な <InlineMath math="B \subseteq M" /> は、<InlineMath math="\omega_1" /> の正則性によりある <InlineMath math="M_i" /> に含まれるので、<InlineMath math="B" /> 上の型は <InlineMath math="\mathcal{M}_{i+1}" /> で実現される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">可算の飽和性と圏性を組み合わせると、次の結論になります。</p>

            <ContentBox type="example" title="Example 5.5-4 (圏性との組み合わせ)">
                <p><InlineMath math="T" /> が <InlineMath math="\kappa" /> 圏的なら、大きさ <InlineMath math="\kappa" /> のモデルは1つだけである。上の命題のモデルと同型なので、大きさ <InlineMath math="\kappa" /> のすべてのモデルは <InlineMath math="\aleph_1" /> 飽和である。</p>
            </ContentBox>

            <p className="leading-relaxed">最も技術的な部分が次の補題です。不飽和という性質を、大きさを越えて移します。</p>

            <ContentBox type="lemma" title="Lemma 5.5-1 (不飽和の伝播)">
                <p><InlineMath math="T" /> が <InlineMath math="\omega" /> 安定とする。ある非可算基数 <InlineMath math="\lambda" /> に飽和でないモデルがあれば、任意の非可算基数 <InlineMath math="\kappa" /> に、<InlineMath math="\aleph_1" /> 飽和でないモデルがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>大きさ <InlineMath math="\lambda" /> の <InlineMath math="\mathcal{M}" /> が、<InlineMath math="|A| \lt \lambda" /> の集合上の型 <InlineMath math="p" /> を省略するとする。以下、階数は <InlineMath math="\mathcal{M}" /> の <InlineMath math="\aleph_0" /> 飽和な初等拡大で測る。<InlineMath math="\mu = |A| + \aleph_0" /> とする。<InlineMath math="\theta(M)" /> が <InlineMath math="\mu" /> より大きい式 <InlineMath math="\theta" /> のうち、<InlineMath math="(\mathrm{RM}, d)" /> が最小のものをとる。任意の式 <InlineMath math="\psi" /> について、<InlineMath math="\theta \land \psi" /> の解が <InlineMath math="\mu" /> より多いことは <InlineMath math="\mathrm{RM}(\theta \land \psi) = \mathrm{RM}(\theta)" /> と同値である（最小性と次数の定義による）。</p>
                <p className="mt-2"><InlineMath math="a_0, a_1, \dots" /> を順に選び、<InlineMath math="a_i" /> は、<InlineMath math="A" /> と <InlineMath math="\theta" /> のパラメータ <InlineMath math="\bar{c}" /> と <InlineMath math="a_j" />（<InlineMath math="j \lt i" />）を使う式のうち、解が <InlineMath math="\mu" /> より多い側をすべて満たすようにする。そのような式は高々 <InlineMath math="\mu" /> 個で、除くべき元は高々 <InlineMath math="\mu" /> 個なので可能である。帰納法と階数の不変性により、<InlineMath math="(a_i)" /> は <InlineMath math="A \cup \bar{c}" /> 上で識別不能で、互いに異なる。</p>
                <p className="mt-2">次に、可算な <InlineMath math="A_0 \subseteq A" /> を作る。<InlineMath math="I = \{ a_i \}" /> とする。<InlineMath math="A \cup \bar{c} \cup I" /> の元を使う満たせる式 <InlineMath math="\chi" /> が、<InlineMath math="p" /> のすべての式を含意することはない（含意すれば、<InlineMath math="\chi" /> の証人が <InlineMath math="p" /> を実現する）。そこで各 <InlineMath math="\chi" /> に、<InlineMath math="\chi \land \neg \psi" /> が満たせる <InlineMath math="\psi \in p" /> がある。<InlineMath math="\chi" /> として <InlineMath math="A_0 \cup \bar{c} \cup I" /> の式をとり、対応する <InlineMath math="\psi" /> のパラメータを <InlineMath math="A_0" /> に加える操作を可算回繰り返すと、<InlineMath math="p" /> の <InlineMath math="A_0" /> への制限 <InlineMath math="p_0" /> は、<InlineMath math="A_0 \cup \bar{c} \cup I" /> 上で孤立しない。</p>
                <p className="mt-2">コンパクト性により、<InlineMath math="I" /> と同じ型の識別不能列 <InlineMath math="(b_j)_{j \lt \kappa}" /> をとり（<InlineMath math="A_0 \cup \bar{c}" /> 上の型は <InlineMath math="I" /> と同じにする。<InlineMath math="B = \{ b_j \}" />）、素モデルの存在の命題で <InlineMath math="A_0 \cup \bar{c} \cup B" /> 上の素モデル <InlineMath math="\mathcal{N}" /> を作る。<InlineMath math="|N| = \kappa" /> である。<InlineMath math="c \in N" /> が <InlineMath math="p_0" /> を実現するなら、<InlineMath math="\mathrm{tp}(c / A_0 \cup \bar{c} \cup B)" /> は有限個の <InlineMath math="b" /> を使う式 <InlineMath math="\chi" /> で孤立する。同じ順序型の <InlineMath math="a" /> に置き換えた <InlineMath math="\chi" /> は満たせて、すべての <InlineMath math="\psi \in p_0" /> について <InlineMath math="\chi \to \psi" /> となる。これは <InlineMath math="p_0" /> が <InlineMath math="A_0 \cup \bar{c} \cup I" /> 上で孤立しないことに反する。よって <InlineMath math="\mathcal{N}" /> は <InlineMath math="p_0" /> を省略する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">代数閉体で、補題の構成がどう見えるかを確かめます。</p>

            <ContentBox type="example" title="Example 5.5-5 (代数閉体の場合)">
                <p><InlineMath math="\mathrm{ACF}" /> では、階数と次数が最小の式は <InlineMath math="x = x" /> で、構成される列 <InlineMath math="a_i" /> は、代数的独立な超越元の列である。識別不能であることは、超越元の間に区別がつかないことに対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの結果を組み合わせると、定理は短く示せます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (モーリーの圏性定理)">
                <p><InlineMath math="T" /> がある非可算基数で圏的ならば、すべての非可算基数で圏的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> が <InlineMath math="\kappa" /> 圏的とする。前の定理により <InlineMath math="T" /> は <InlineMath math="\omega" /> 安定である。非可算基数 <InlineMath math="\lambda" /> に飽和でないモデルがあるとする。不飽和の伝播の補題により、大きさ <InlineMath math="\kappa" /> に <InlineMath math="\aleph_1" /> 飽和でないモデルがある。これは、大きさ <InlineMath math="\kappa" /> のモデルがすべて <InlineMath math="\aleph_1" /> 飽和であることに反する。よって大きさ <InlineMath math="\lambda" /> のモデルはすべて飽和である。飽和モデルは、同じ大きさで初等同値なら同型であり（前節）、<InlineMath math="T" /> は完全なので、大きさ <InlineMath math="\lambda" /> のモデルはすべて同型である。モデルの存在は上方定理による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の対象となる理論の例を挙げます。</p>

            <ContentBox type="example" title="Example 5.5-6 (圏的な理論)">
                <p><InlineMath math="\mathrm{ACF}_p" /> は非可算の濃度で圏的である。有理数体の上の零でないベクトル空間の理論も同じで、非可算では次元が濃度に一致する。これらは可算の濃度では圏的でない。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>モーリーの定理の証明の流れ</>}>
                <Fig421z />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モデルの分類</h2>

            <p className="leading-relaxed">モーリーの定理は、理論を分類する研究の出発点です。</p>

            <ContentBox type="remark" title="分類プログラム">
                <p>非可算圏的な理論では、モデルはある1つの次元（代数閉体なら超越次数）で分類できます。ボールドウィンとラクランはこれを確立し、可算モデルの個数が <InlineMath math="1" /> か可算無限であることを示しました。シェラはさらに、安定性の階層を使って、一般の理論のモデルの分類を進めました。</p>
            </ContentBox>

            <p className="leading-relaxed">圏性定理の証明の全体をまとめます。</p>

            <p className="leading-relaxed">モーリーの定理の証明は、ラムゼーの定理、コンパクト性、階数の理論と、この章と前章の道具をすべて使います。</p>

            <p className="leading-relaxed">全体の流れは、本節の最後の図で確認してください。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>識別不能列のスコーレム閉包は、可算な集合上の型を可算個しか実現しない。</li>
                    <li>非可算圏性は <InlineMath math="\omega" /> 安定性を与え、不飽和の伝播により、すべての非可算モデルは飽和する。</li>
                    <li>したがって、ある非可算濃度で圏的な可算理論は、すべての非可算濃度で圏的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
