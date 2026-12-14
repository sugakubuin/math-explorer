import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1, Fig2_2_2 } from '../figures/Figures';

export default function SeparationTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">交わらない2つの凸集合は、超平面で隔てられます。幾何的には当たり前に見えるこの事実が、凸解析の双対性のすべての源です。射影を使うと、短い議論で証明できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">超平面は、空間を2つの半空間に分けます。2つの集合がそれぞれ別の側にあれば、1次関数の値で区別できます。分離とは、集合の違いを1次関数で証言することだと言えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">点と閉凸集合の分離</h2>
            <p className="leading-relaxed">まず、閉凸集合とその外の1点を分けます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (点の強分離)">
                <p><InlineMath math="C" /> を空でない閉凸集合、<InlineMath math="x \notin C" /> とする。このとき <InlineMath math="a \ne 0" /> で</p>
                <BlockMath math="\sup_{y \in C}\langle a, y\rangle < \langle a, x\rangle" />
                <p>を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = P_C x" />、<InlineMath math="a = x - p \ne 0" /> とする。Theorem 2.1-2 より、<InlineMath math="y \in C" /> に対し <InlineMath math="\langle a, y\rangle \le \langle a, p\rangle" /> である。一方 <InlineMath math="\langle a, x\rangle = \langle a, p\rangle + \|a\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果は、閉凸集合が「外側から」完全に記述できることを意味します。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (半空間の共通部分)">
                <p>閉凸集合 <InlineMath math="C \ne \mathbb{R}^n" /> は、<InlineMath math="C" /> を含むすべての閉半空間の共通部分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>共通部分は <InlineMath math="C" /> を含む。<InlineMath math="x \notin C" /> ならば、Theorem 2.2-1 の <InlineMath math="a" /> と <InlineMath math="\displaystyle \beta = \sup_C\langle a, y\rangle" /> が定める半空間は、<InlineMath math="C" /> を含み <InlineMath math="x" /> を含まない。<InlineMath math="C = \emptyset" /> の場合は、向かい合う2つの交わらない半空間をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">境界の点では、集合に接する超平面が引けます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (支持超平面)">
                <p><InlineMath math="a \ne 0" /> と <InlineMath math="x_0 \in \overline{C}" /> が、すべての <InlineMath math="y \in C" /> で <InlineMath math="\langle a, y\rangle \le \langle a, x_0\rangle" /> を満たすとき、超平面 <InlineMath math="\{y \mid \langle a, y\rangle = \langle a, x_0\rangle\}" /> を <InlineMath math="x_0" /> における <InlineMath math="C" /> の<b>支持超平面（supporting hyperplane）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (円板と正方形)">
                <p>単位円板の境界点 <InlineMath math="x_0" /> では、接線 <InlineMath math="\langle x_0, y\rangle = 1" /> がただ1つの支持超平面である。正方形の頂点では、支持超平面は無数にある。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>円板と正方形の支持超平面。</>}>
                <Fig2_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この見方では、凸集合は点の集まりであると同時に、満たす1次不等式の集まりでもあります。2つの表し方を行き来することが、双対性と呼ばれる考え方の出発点です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">固有分離</h2>
            <p className="leading-relaxed">2つの凸集合を分けるときは、「両方とも超平面に含まれる」という無意味な分け方を除く必要があります。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (分離と固有分離)">
                <p>空でない凸集合 <InlineMath math="C, D" /> に対し、<InlineMath math="a \ne 0" /> が</p>
                <BlockMath math="\sup_{x\in C}\langle a, x\rangle \le \inf_{y\in D}\langle a, y\rangle" />
                <p>を満たすとき、<InlineMath math="a" /> は <InlineMath math="C" /> と <InlineMath math="D" /> を<b>分離する（separate）</b>という。さらに <InlineMath math="\displaystyle \inf_{C}\langle a, x\rangle < \sup_{D}\langle a, y\rangle" /> が成り立つとき、固有分離（proper separation）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (固有でない分離)">
                <p><InlineMath math="\mathbb{R}^2" /> で <InlineMath math="C = [0,1]\times\{0\}" />、<InlineMath math="D = [2,3]\times\{0\}" /> とする。<InlineMath math="a = (0,1)" /> は分離するが、両集合が超平面上にあるので固有でない。<InlineMath math="a = (1,0)" /> は固有分離を与える。</p>
            </ContentBox>

            <Figure label="Figure 2.2-2" caption={<>固有でない分離と、固有分離。</>}>
                <Fig2_2_2 />
            </Figure>
            <p className="leading-relaxed">固有分離できるための条件は、相対的内部が交わらないことです。まず、原点を分ける場合を示します。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (原点の分離)">
                <p><InlineMath math="E" /> を空でない凸集合で <InlineMath math="0 \notin \mathrm{ri}\,E" /> とする。このとき <InlineMath math="a \ne 0" /> で、すべての <InlineMath math="x \in E" /> で <InlineMath math="\langle a, x\rangle \le 0" />、ある <InlineMath math="x \in E" /> で <InlineMath math="\langle a, x\rangle < 0" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \notin \mathrm{aff}\,E" /> の場合、<InlineMath math="p = P_{\mathrm{aff}E}(0) \ne 0" /> とすると、<InlineMath math="x \in \mathrm{aff}\,E" /> で <InlineMath math="\langle p, x\rangle = \|p\|^2 > 0" /> なので <InlineMath math="a = -p" /> でよい。</p>
                <p><InlineMath math="0 \in \mathrm{aff}\,E" /> の場合、<InlineMath math="V = \mathrm{aff}\,E" /> は部分空間である。Corollary 1.4-1 (3) より <InlineMath math="0 \notin \mathrm{ri}\,\overline{E}" /> なので、<InlineMath math="x_k \to 0" /> となる <InlineMath math="x_k \in V \setminus \overline{E}" /> がとれる。<InlineMath math="p_k = P_{\overline{E}}x_k" /> とし、<InlineMath math="a_k = (x_k - p_k)/\|x_k - p_k\| \in V" /> とする。部分列をとって <InlineMath math="a_k \to a" /> とできる。<InlineMath math="y \in E" /> に対し <InlineMath math="\langle a_k, y - p_k\rangle \le 0" /> である。<InlineMath math="0 \in \overline{E}" /> ならば <InlineMath math="p_k \to 0" /> なので <InlineMath math="\langle a, y\rangle \le 0" /> を得る。<InlineMath math="0 \notin \overline{E}" /> ならば、Theorem 2.2-1 を <InlineMath math="x = 0" /> に使えばよい。</p>
                <p>最後に、<InlineMath math="a \in V" /> が <InlineMath math="E" /> 上で恒等的に <InlineMath math="\langle a, x\rangle = 0" /> ならば、<InlineMath math="E" /> が張る <InlineMath math="V" /> 全体と直交して <InlineMath math="a = 0" /> となる。よって <InlineMath math="0 \in \mathrm{aff}\,E" /> の場合も、ある <InlineMath math="x \in E" /> で不等号は真になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">原点の分離ができれば、差集合を考えることで2つの集合の分離が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (固有分離定理)">
                <p>空でない凸集合 <InlineMath math="C, D" /> が <InlineMath math="\mathrm{ri}\,C \cap \mathrm{ri}\,D = \emptyset" /> を満たすならば、<InlineMath math="C" /> と <InlineMath math="D" /> は固有分離できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E = C - D" /> とする。Theorem 1.4-3 (3) より <InlineMath math="\mathrm{ri}\,E = \mathrm{ri}\,C - \mathrm{ri}\,D" /> なので、仮定は <InlineMath math="0 \notin \mathrm{ri}\,E" /> を意味する。Lemma 2.2-1 の <InlineMath math="a" /> は、すべての <InlineMath math="x \in C" />、<InlineMath math="y \in D" /> で <InlineMath math="\langle a, x\rangle \le \langle a, y\rangle" /> を満たし、ある組で真の不等号となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">Theorem 2.2-2 を1点と凸集合に使うと、支持超平面の存在がわかります。</p>

            <ContentBox type="corollary" title="Corollary 2.2-2 (支持超平面定理)">
                <p>凸集合 <InlineMath math="C" /> の点 <InlineMath math="x_0" />（<InlineMath math="\overline{C}" /> の点でもよい）が <InlineMath math="\mathrm{int}\,C" /> に属さないならば、<InlineMath math="x_0" /> における支持超平面が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{int}\,C \ne \emptyset" /> ならば <InlineMath math="\mathrm{ri}\,C = \mathrm{int}\,C" /> なので、<InlineMath math="C" /> と <InlineMath math="\{x_0\}" /> に Theorem 2.2-2 を使う。<InlineMath math="\mathrm{int}\,C = \emptyset" /> ならば <InlineMath math="\mathrm{aff}\,C \ne \mathbb{R}^n" /> なので、<InlineMath math="\mathrm{aff}\,C" /> を含む超平面をとればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">固有分離定理の仮定は、相対的内部が交わらないことだけです。境界で接している2つの集合も分けられます。仮定が弱いので、後の章で最適性条件を導くときに広く使えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">双極定理</h2>
            <p className="leading-relaxed">分離定理の最初の応用として、Proposition 1.2-1 (3) の残りを埋めます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (双極定理)">
                <p>凸錐 <InlineMath math="K" /> に対し、次が成り立つ。</p>
                <BlockMath math="K^{\circ\circ} = \overline{K}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K^{\circ\circ}" /> は閉で <InlineMath math="K" /> を含むので <InlineMath math="\overline{K} \subset K^{\circ\circ}" /> である。<InlineMath math="x \notin \overline{K}" /> とする。Theorem 2.2-1 より <InlineMath math="\displaystyle \sup_{\overline{K}}\langle a, y\rangle < \langle a, x\rangle" /> となる <InlineMath math="a" /> がある。錐の上で上に有界な1次関数は <InlineMath math="0" /> 以下なので、<InlineMath math="a \in K^\circ" /> である。また <InlineMath math="0 \in \overline{K}" /> より <InlineMath math="\langle a, x\rangle > 0" /> である。よって <InlineMath math="x \notin K^{\circ\circ}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ハーン＝バナッハの定理">
                <p>分離定理は、無限次元ではハーン＝バナッハの定理の幾何学的な形になります。関数解析で扱う内容です。無限次元では、開集合の存在などの追加の仮定が必要になり、有限次元の相対的内部のような便利な概念がそのまま使えません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉凸集合の外の点は、超平面で強く分離できる（Theorem 2.2-1）。</li>
                    <li>閉凸集合は、それを含む閉半空間の共通部分である（Corollary 2.2-1）。</li>
                    <li>相対的内部が交わらない凸集合は固有分離できる（Theorem 2.2-2）。</li>
                    <li>凸錐の2回の極は閉包に戻る（Theorem 2.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
