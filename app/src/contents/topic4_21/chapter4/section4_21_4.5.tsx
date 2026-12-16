import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421t } from '../figures/Figures';

export default function QuantifierElimination() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">論理式の量化記号は、定義される集合を複雑にします。ところが理論によっては、どんな論理式も量化記号のない式と同値になります。この性質が分かると、定義できる集合の形がすべて見え、完全性や決定可能性が得られます。</p>

            <p className="leading-relaxed">高校数学の判別式は、その身近な例です。「実数解 <InlineMath math="x" /> が存在する」という量化を含む条件が、係数だけの不等式に置き換わります。この節では、同じ仕組みを一般化します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量化子消去の判定法</h2>

            <p className="leading-relaxed">定義と、実際に使う判定法を述べます。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (量化子消去)">
                <p>理論 <InlineMath math="T" /> が<b>量化子消去</b>（quantifier elimination）をもつとは、任意の論理式 <InlineMath math="\varphi(\bar{x})" /> に対して、量化記号のない式 <InlineMath math="\psi(\bar{x})" /> で <InlineMath math="T \models \varphi \leftrightarrow \psi" /> となるものがあることをいう。定数がなく <InlineMath math="\bar{x}" /> が空のときに備え、恒真な式 <InlineMath math="\top" /> と偽な式 <InlineMath math="\bot" /> も量化記号のない式とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (2次方程式)">
                <p>実数の順序体の構造で、<InlineMath math="\exists x \, (x^2 + b x + c = 0)" /> は、量化記号のない式 <InlineMath math="0 \leq b^2 - 4c" /> と同値である。これは量化子消去の1回分にあたる。</p>
            </ContentBox>

            <p className="leading-relaxed">判定法は、共通の部分構造を2つのモデルが持つとき、存在する証人が移せるかを調べます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (量化子消去の判定法)">
                <p>次の条件が成り立つならば、<InlineMath math="T" /> は量化子消去をもつ（言語に定数がないときは、<InlineMath math="A" /> が空の場合も含める）。<InlineMath math="T" /> のモデル <InlineMath math="\mathcal{M}, \mathcal{N}" /> と共通の部分構造 <InlineMath math="\mathcal{A}" />、<InlineMath math="\bar{a}" /> を <InlineMath math="A" /> の元、<InlineMath math="\theta(\bar{x}, y)" /> を量化記号のない式とするとき、<InlineMath math="\mathcal{M} \models \exists y \, \theta(\bar{a}, y)" /> ならば <InlineMath math="\mathcal{N} \models \exists y \, \theta(\bar{a}, y)" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>式の構造の帰納法により、<InlineMath math="\varphi(\bar{x}) = \exists y \, \theta(\bar{x}, y)" />（<InlineMath math="\theta" /> は量化記号なし）の場合に消去できれば十分である。新しい定数 <InlineMath math="\bar{c}" /> を使い、<InlineMath math="\Gamma = \{ \psi(\bar{c}) : \psi" /> は量化記号なしで <InlineMath math="T \models \varphi(\bar{c}) \to \psi(\bar{c}) \}" /> とする。</p>
                <p className="mt-2"><InlineMath math="T \cup \Gamma \models \varphi(\bar{c})" /> を示す。そうでなければ <InlineMath math="\Gamma" /> と <InlineMath math="\neg \varphi(\bar{c})" /> を満たす <InlineMath math="T" /> のモデル <InlineMath math="\mathcal{N}" /> がある。<InlineMath math="\bar{c}" /> が生成する部分構造を <InlineMath math="\mathcal{A}" /> とし、<InlineMath math="\mathcal{A}" /> で成り立つ量化記号のない文の全体を <InlineMath math="D" /> とする。<InlineMath math="T \cup D \cup \{ \varphi(\bar{c}) \}" /> が矛盾すれば、コンパクト性により有限個の <InlineMath math="\delta \in D" /> の連言 <InlineMath math="\delta" /> で <InlineMath math="T \models \varphi \to \neg \delta" /> となり、<InlineMath math="\neg \delta \in \Gamma" /> が <InlineMath math="\mathcal{N}" /> で成り立つので矛盾する。よって無矛盾で、そのモデル <InlineMath math="\mathcal{M}" /> は <InlineMath math="\mathcal{A}" /> と同型な部分構造をもち、<InlineMath math="\varphi(\bar{c})" /> が成り立つ。条件により <InlineMath math="\mathcal{N} \models \varphi(\bar{c})" /> となり、矛盾する。</p>
                <p className="mt-2">したがって <InlineMath math="T \cup \Gamma \models \varphi(\bar{c})" /> であり、コンパクト性により有限個の <InlineMath math="\psi_i \in \Gamma" /> で <InlineMath math="T \models \bigwedge \psi_i \to \varphi" /> となる。<InlineMath math="\bigwedge \psi_i" /> が求める式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">稠密線形順序と代数的閉体</h2>

            <p className="leading-relaxed">2つの代表的な理論で、条件を確かめます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-2 (稠密線形順序の量化子消去)">
                <p>端点のない稠密な全順序の理論 DLO は、量化子消去をもち、完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{M}, \mathcal{N}" /> を DLO のモデル、<InlineMath math="\bar{a}" /> を共通部分構造の元とし、<InlineMath math="b \in M" /> が <InlineMath math="\theta(\bar{a}, b)" /> をみたすとする。<InlineMath math="b" /> が <InlineMath math="\bar{a}" /> のある元に等しければ <InlineMath math="b' = b" /> とする。そうでなければ、<InlineMath math="b" /> は <InlineMath math="\bar{a}" /> の順序の区間（両端を含む無限区間も考える）の内部にある。<InlineMath math="\mathcal{N}" /> は稠密で端点がないので、同じ区間に <InlineMath math="b'" /> がとれる。<InlineMath math="\bar{a}, b" /> と <InlineMath math="\bar{a}, b'" /> は同じ大小関係をもつので、量化記号のない式 <InlineMath math="\theta" /> の真偽は一致する。判定法により消去できる。定数のない言語なので、量化記号のない文は <InlineMath math="\top" /> と <InlineMath math="\bot" /> に同値で、すべての文が <InlineMath math="T" /> で決定される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">消去の結果がどんな式になるかを、順序の場合に見ます。</p>

            <ContentBox type="example" title="Example 4.5-2 (消去の実例)">
                <p>DLO で <InlineMath math="\exists y \, (x_1 \lt y \land y \lt x_2)" /> は、<InlineMath math="x_1 \lt x_2" /> と同値である。<InlineMath math="\exists y \, (x \lt y)" /> は、端点がないので常に真で、<InlineMath math="\top" /> と同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">次は代数閉体です。多項式の根の性質が、判定法の条件を与えます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-3 (代数的閉体の量化子消去)">
                <p>代数的閉体の理論 ACF は、環の言語 <InlineMath math="\{ 0, 1, +, -, \cdot \}" /> で量化子消去をもつ。標数を <InlineMath math="p" />（<InlineMath math="0" /> か素数）に固定した理論 <InlineMath math="\mathrm{ACF}_p" /> は完全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共通の部分構造 <InlineMath math="\mathcal{A}" /> は整域である。<InlineMath math="\mathcal{M}, \mathcal{N}" /> は代数閉体なので、<InlineMath math="A" /> の分数体の代数閉包 <InlineMath math="F" /> は、代数閉包の一意性により、両方に <InlineMath math="A" /> を固定して埋め込める。<InlineMath math="b \in M" /> が <InlineMath math="\theta(\bar{a}, b)" /> をみたすとする。<InlineMath math="\theta" /> を選言標準形にすれば、ある選言肢の、多項式の等式 <InlineMath math="p_i(y) = 0" /> と非等式 <InlineMath math="q_j(y) \neq 0" /> の連言をみたす。係数は <InlineMath math="A" /> にある。ある <InlineMath math="p_i" /> が <InlineMath math="0" /> でない多項式なら、<InlineMath math="b" /> は <InlineMath math="F" /> 上代数的なので <InlineMath math="b \in F" /> であり、<InlineMath math="\mathcal{N}" /> でも条件をみたす。どの <InlineMath math="p_i" /> も <InlineMath math="0" /> なら、非等式だけである。<InlineMath math="\mathcal{N}" /> は無限体なので、有限個の根を避けた <InlineMath math="b' \in N" /> がとれる。判定法により消去できる。</p>
                <p className="mt-2">完全性を示す。消去により、文は量化記号のない文と同値で、その真偽は素体の中の数の計算で決まる。素体は標数 <InlineMath math="p" /> で定まるので、<InlineMath math="\mathrm{ACF}_p" /> のモデルはすべて同じ文を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全性の応用として、次の移し替えの原理が得られます。</p>

            <ContentBox type="example" title="Example 4.5-3 (レフシェッツ原理)">
                <p><InlineMath math="\mathrm{ACF}_0" /> は完全なので、<InlineMath math="\mathbb{C}" /> で真な文は、すべての標数 <InlineMath math="0" /> の代数閉体で真である。標数の移行原理により、十分大きい素数 <InlineMath math="p" /> の代数閉体でも真になる。たとえば、単射な多項式写像が全射であることは、有限体の代数閉包では各有限部分体で鳩の巣原理を使って示せるので、<InlineMath math="\mathbb{C}" /> でも成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">完全性に加えて、非可算の濃度では、モデルが1つに決まります。超越次数という量を使います。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (代数的閉体の範疇性)">
                <p>標数が等しい2つの代数閉体が、同じ非可算の濃度をもてば同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>体 <InlineMath math="F" /> とその素体 <InlineMath math="P" /> について、<InlineMath math="P" /> 上で代数的に独立な元の極大な族 <InlineMath math="B" />（超越基底）をツォルンの補題でとる。<InlineMath math="F" /> は <InlineMath math="P(B)" /> 上代数的で、代数閉体なので <InlineMath math="P(B)" /> の代数閉包である。<InlineMath math="P(B)" /> の濃度は <InlineMath math="\max(|B|, \aleph_0)" /> で、代数拡大は濃度を変えないから、<InlineMath math="|F|" /> が非可算なら <InlineMath math="|B| = |F|" /> である。同じ濃度の2つの体では、基底の間の全単射が <InlineMath math="P(B)" /> の同型に延び、代数閉包の一意性で全体の同型に延びる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">範疇性（はんちゅうせい）を使うと、複素数体の特徴づけが得られます。</p>

            <ContentBox type="example" title="Example 4.5-4 (複素数の特徴づけ)">
                <p>標数 <InlineMath math="0" /> で濃度が連続体の代数閉体は、すべて <InlineMath math="\mathbb{C}" /> と同型である。一方、可算な代数閉体は超越次数が <InlineMath math="0, 1, 2, \dots, \aleph_0" /> と異なるので、同型とは限らない。</p>
            </ContentBox>

            <Figure label="Figure 4.5-1" caption={<>代数閉体は超越基底の大きさで分類される。可算では複数、非可算では1つ</>}>
                <Fig421t />
            </Figure>

            <ContentBox type="remark" title="消去と決定可能性">
                <p>消去の手順が実際に計算できるとき、理論は決定可能になります。実数の順序体の量化子消去（タルスキ）は、幾何の問題を自動的に判定する方法を与え、実用のアルゴリズムも開発されています。</p>
            </ContentBox>

            <p className="leading-relaxed">量化子消去の2つの例を通して、完全性と分類の方法を見ました。</p>

            <p className="leading-relaxed">量化子消去ができるかどうかは、言語の選び方にもよります。順序の記号や割り切れるかを表す記号を言語に加えると、消去できるようになる理論があります。</p>

            <p className="leading-relaxed">量化子消去は、理論ごとの証明が必要な性質です。この節の2つの例では、部分構造の上の証人を移すという同じ手順で確かめました。次の節では、消去より少し弱いモデル完全性を調べます。実閉体でも同じ手順が使えます。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>量化子消去は、すべての式が量化記号のない式と同値になる性質で、部分構造の条件で判定できる。</li>
                    <li>DLO と ACF は量化子消去をもち、DLO と <InlineMath math="\mathrm{ACF}_p" /> は完全である。</li>
                    <li>代数閉体は超越次数で分類され、非可算の濃度では濃度だけで決まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
