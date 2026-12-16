import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompactnessOfProductsAndTychonoff() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §5.2 では、位相空間の族から積空間を構成しました。本節では、コンパクト空間の積が再びコンパクトになることを示します。
                有限個の積は「チューブ補題」を用いて初等的に扱えます。無限個の積については、ツォルンの補題を用いて<b>チコノフの定理</b>を証明します。
                この結果は、§7.5 でユークリッド空間のコンパクト集合を特徴づける際に不可欠になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チューブ補題</h2>

            <p>
                積空間 <InlineMath math="X \times Y" /> の中で、1本の「ファイバー」<InlineMath math="\{x_0\} \times Y" /> を含む開集合を考えます。
                <InlineMath math="Y" /> がコンパクトならば、その開集合はファイバーの周りの「太さをもつ管」全体を含みます。
            </p>

            <ContentBox type="lemma" title="Lemma 7.4-1 (チューブ補題)">
                <p>位相空間 <InlineMath math="X" />、コンパクト空間 <InlineMath math="Y" /> と、点 <InlineMath math="x_0 \in X" /> について、<InlineMath math="\{x_0\} \times Y \subset W" /> をみたす <InlineMath math="X \times Y" /> の開集合 <InlineMath math="W" /> があるとき、<InlineMath math="U \times Y \subset W" /> をみたす <InlineMath math="x_0" /> の開近傍 <InlineMath math="U" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="y \in Y" /> について <InlineMath math="(x_0, y) \in W" /> であるから、Proposition 5.2-1 より <InlineMath math="(x_0, y) \in U_y \times V_y \subset W" /> をみたす開集合 <InlineMath math="U_y \subset X" />、<InlineMath math="V_y \subset Y" /> がある。<InlineMath math="\{V_y\}_{y \in Y}" /> は <InlineMath math="Y" /> の開被覆であり、<InlineMath math="Y" /> のコンパクト性から有限個の <InlineMath math="y_1, \dots, y_n" /> で <InlineMath math="Y = V_{y_1} \cup \dots \cup V_{y_n}" /> となる。</p>
                <p className="mt-2"><InlineMath math="U = U_{y_1} \cap \dots \cap U_{y_n}" /> とおくと、<InlineMath math="U" /> は <InlineMath math="x_0" /> を含む開集合である。任意の <InlineMath math="(x, y) \in U \times Y" /> について、<InlineMath math="y \in V_{y_i}" /> となる <InlineMath math="i" /> をとると、<InlineMath math="x \in U \subset U_{y_i}" /> であるから <InlineMath math="(x, y) \in U_{y_i} \times V_{y_i} \subset W" /> である。よって <InlineMath math="U \times Y \subset W" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                補題の仮定から <InlineMath math="Y" /> のコンパクト性を外すと、結論は成り立ちません。具体的な開集合で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (チューブ補題が成り立たない例)">
                <p><InlineMath math="X = Y = \mathbb{R}" />、<InlineMath math="x_0 = 0" /> とし、次の集合を考える。</p>
                <BlockMath math="W = \{ (x, y) \in \mathbb{R}^2 \mid |xy| < 1 \}" />
                <p className="mt-2"><InlineMath math="W" /> は連続関数 <InlineMath math="(x, y) \mapsto xy" /> による開区間 <InlineMath math="(-1, 1)" /> の逆像であるから開集合であり、<InlineMath math="\{0\} \times \mathbb{R} \subset W" /> をみたす。</p>
                <p className="mt-2">一方、<InlineMath math="0" /> の任意の開近傍 <InlineMath math="U" /> は、ある <InlineMath math="\delta > 0" /> について <InlineMath math="(-\delta, \delta)" /> を含む。<InlineMath math="x = \delta/2" />、<InlineMath math="y = 2/x" /> とおくと <InlineMath math="(x, y) \in U \times \mathbb{R}" /> であるが、<InlineMath math="|xy| = 2" /> であるから <InlineMath math="(x, y) \notin W" /> である。よって <InlineMath math="U \times \mathbb{R} \subset W" /> をみたす <InlineMath math="U" /> は存在しない。<InlineMath math="\mathbb{R}" /> がコンパクトでないため、管が先細りになってしまう。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限積のコンパクト性</h2>

            <p>
                チューブ補題を使うと、2つのコンパクト空間の積がコンパクトであることが示せます。
                考え方は、まず各ファイバー <InlineMath math="\{x\} \times Y" /> を有限個の開集合で覆い、次にチューブ補題でファイバーを太らせて、<InlineMath math="X" /> のコンパクト性で有限個にまとめる、というものです。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (有限積のコンパクト性)">
                <p>コンパクト空間 <InlineMath math="X, Y" /> の積空間 <InlineMath math="X \times Y" /> はコンパクトである。帰納的に、有限個のコンパクト空間の積空間はコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{G}" /> を <InlineMath math="X \times Y" /> の開被覆とする。点 <InlineMath math="x \in X" /> を固定する。各 <InlineMath math="y \in Y" /> について <InlineMath math="(x, y) \in G_y" /> をみたす <InlineMath math="G_y \in \mathcal{G}" /> をとり、Proposition 5.2-1 より <InlineMath math="(x, y) \in U_y \times V_y \subset G_y" /> をみたす開集合 <InlineMath math="U_y, V_y" /> をとる。<InlineMath math="\{V_y\}" /> は <InlineMath math="Y" /> の開被覆であるから、有限個の <InlineMath math="y_1, \dots, y_n" /> で <InlineMath math="Y = V_{y_1} \cup \dots \cup V_{y_n}" /> となる。このとき <InlineMath math="W_x = G_{y_1} \cup \dots \cup G_{y_n}" /> は <InlineMath math="\{x\} \times Y" /> を含む開集合である。実際、<InlineMath math="y \in V_{y_i}" /> ならば <InlineMath math="(x, y) \in U_{y_i} \times V_{y_i} \subset G_{y_i}" /> である。</p>
                <p className="mt-2">チューブ補題（Lemma 7.4-1）より、<InlineMath math="U_x \times Y \subset W_x" /> をみたす <InlineMath math="x" /> の開近傍 <InlineMath math="U_x" /> がある。<InlineMath math="\{U_x\}_{x \in X}" /> は <InlineMath math="X" /> の開被覆であるから、<InlineMath math="X" /> のコンパクト性より有限個の <InlineMath math="x_1, \dots, x_m" /> で <InlineMath math="X = U_{x_1} \cup \dots \cup U_{x_m}" /> となる。したがって</p>
                <BlockMath math="X \times Y = \bigcup_{k=1}^m (U_{x_k} \times Y) \subset \bigcup_{k=1}^m W_{x_k}" />
                <p className="mt-2">であり、各 <InlineMath math="W_{x_k}" /> は <InlineMath math="\mathcal{G}" /> の有限個の元の和集合であるから、<InlineMath math="\mathcal{G}" /> から有限部分被覆が選べる。よって <InlineMath math="X \times Y" /> はコンパクトである。</p>
                <p className="mt-2">有限個の場合は、<InlineMath math="X_1 \times \dots \times X_n" /> が <InlineMath math="(X_1 \times \dots \times X_{n-1}) \times X_n" /> と同相であること（Theorem 5.2-1 で各成分への写像の連続性を確かめればよい）を用いて、<InlineMath math="n" /> に関する帰納法で示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆向きの主張も成り立ちます。積空間がコンパクトならば、各成分もコンパクトです。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (積がコンパクトであるための必要十分条件)">
                <p><InlineMath math="X, Y" /> を空でない位相空間とする。<InlineMath math="X \times Y" /> がコンパクトならば、射影 <InlineMath math="p_X: X \times Y \to X" /> は連続な全射であるから、Theorem 7.2-1 より <InlineMath math="X = p_X(X \times Y)" /> はコンパクトである。同様に <InlineMath math="Y" /> もコンパクトである。Proposition 7.4-1 と合わせると、次が確認できる。</p>
                <BlockMath math="X \times Y \text{ がコンパクト} \iff X, Y \text{ がともにコンパクト}" />
                <p className="mt-2">たとえば <InlineMath math="\mathbb{R}" /> はコンパクトでないから、<InlineMath math="\mathbb{R} \times Y" />（<InlineMath math="Y \neq \emptyset" />）はコンパクトでない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チコノフの定理</h2>

            <p>
                無限個の積では、チューブ補題による帰納法が使えません。代わりに、コンパクト性の有限交叉性による特徴づけ（Proposition 7.1-3）を用い、有限交叉性をもつ集合族を「これ以上大きくできない」ところまで広げる、という方法をとります。
                その準備として、極大な有限交叉族の性質をまとめておきます。
            </p>

            <ContentBox type="lemma" title="Lemma 7.4-2 (極大な有限交叉族)">
                <p>集合 <InlineMath math="X" /> の部分集合の族 <InlineMath math="\mathcal{A}" /> が有限交叉性（任意の有限個の元の共通部分が空でない）をもつとする。このとき、<InlineMath math="\mathcal{A}" /> を含み有限交叉性をもつ族のうち、包含関係について極大なもの <InlineMath math="\mathcal{M}" /> が存在する。さらに、<InlineMath math="\mathcal{M}" /> は次をみたす。</p>
                <p className="mt-2">(1) <InlineMath math="\mathcal{M}" /> の有限個の元の共通部分は <InlineMath math="\mathcal{M}" /> に属する。</p>
                <p className="mt-2">(2) 部分集合 <InlineMath math="B \subset X" /> が <InlineMath math="\mathcal{M}" /> のすべての元と交わるならば、<InlineMath math="B \in \mathcal{M}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{A}" /> を含み有限交叉性をもつ族の全体を <InlineMath math="\mathcal{P}" /> とし、包含関係で順序を入れる。<InlineMath math="\mathcal{A} \in \mathcal{P}" /> であるから <InlineMath math="\mathcal{P}" /> は空でない。<InlineMath math="\mathcal{P}" /> の全順序部分集合（鎖）<InlineMath math="\{\mathcal{C}_i\}" /> について、和集合 <InlineMath math="\displaystyle \bigcup_i \mathcal{C}_i" /> の有限個の元 <InlineMath math="C_1, \dots, C_k" /> は、鎖の性質からある1つの <InlineMath math="\mathcal{C}_i" /> にすべて属するので、<InlineMath math="C_1 \cap \dots \cap C_k \neq \emptyset" /> である。よって <InlineMath math="\displaystyle \bigcup_i \mathcal{C}_i \in \mathcal{P}" /> は鎖の上界である。ツォルンの補題より、<InlineMath math="\mathcal{P}" /> は極大元 <InlineMath math="\mathcal{M}" /> をもつ。</p>
                <p className="mt-2">(1) <InlineMath math="M_1, \dots, M_k \in \mathcal{M}" /> とし、<InlineMath math="M' = M_1 \cap \dots \cap M_k" /> とおく。<InlineMath math="\mathcal{M} \cup \{M'\}" /> の有限個の元の共通部分は、<InlineMath math="\mathcal{M}" /> の有限個の元の共通部分であるから空でない。よって <InlineMath math="\mathcal{M} \cup \{M'\} \in \mathcal{P}" /> であり、極大性より <InlineMath math="M' \in \mathcal{M}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathcal{M} \cup \{B\}" /> の有限個の元の共通部分は、<InlineMath math="\mathcal{M}" /> の有限個の元の共通部分であるか、<InlineMath math="B \cap M_1 \cap \dots \cap M_k" /> の形である。後者は (1) より <InlineMath math="B \cap M'" />（<InlineMath math="M' \in \mathcal{M}" />）と書けるので、仮定より空でない。よって <InlineMath math="\mathcal{M} \cup \{B\} \in \mathcal{P}" /> であり、極大性より <InlineMath math="B \in \mathcal{M}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題を用いて、任意個のコンパクト空間の積がコンパクトであることを示します。積位相が「有限個の座標だけを制限する開集合」から生成されていること（Definition 5.2-2）が、証明の鍵になります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (チコノフの定理)">
                <p>コンパクト空間の族 <InlineMath math="\{X_\alpha\}_{\alpha \in \Lambda}" />（<InlineMath math="\Lambda" /> は無限集合でもよい）の積空間 <InlineMath math="\displaystyle \prod_{\alpha \in \Lambda} X_\alpha" /> は、積位相（Definition 5.2-2）に関してコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle X = \prod_{\alpha \in \Lambda} X_\alpha" /> とし、<InlineMath math="p_\alpha: X \to X_\alpha" /> を射影とする。Proposition 7.1-3 より、有限交叉性をもつ <InlineMath math="X" /> の閉集合の族 <InlineMath math="\mathcal{F}" /> について <InlineMath math="\displaystyle \bigcap_{F \in \mathcal{F}} F \neq \emptyset" /> を示せばよい。Lemma 7.4-2 より、<InlineMath math="\mathcal{F}" /> を含む極大な有限交叉族 <InlineMath math="\mathcal{M}" /> をとる。</p>
                <p className="mt-2">(i) 点 <InlineMath math="x" /> の構成：各 <InlineMath math="\alpha" /> について、<InlineMath math="M_1, \dots, M_k \in \mathcal{M}" /> ならば</p>
                <BlockMath math="p_\alpha(M_1) \cap \dots \cap p_\alpha(M_k) \supset p_\alpha(M_1 \cap \dots \cap M_k) \neq \emptyset" />
                <p className="mt-2">であるから、閉集合の族 <InlineMath math="\{ \overline{p_\alpha(M)} \}_{M \in \mathcal{M}}" /> は <InlineMath math="X_\alpha" /> で有限交叉性をもつ。<InlineMath math="X_\alpha" /> はコンパクトであるから、Proposition 7.1-3 より、すべての <InlineMath math="\overline{p_\alpha(M)}" /> に属する点 <InlineMath math="x_\alpha" /> がある。各 <InlineMath math="\alpha" /> についてこのような <InlineMath math="x_\alpha" /> を1つずつ選び（選択公理）、<InlineMath math="x = (x_\alpha)_{\alpha \in \Lambda} \in X" /> とおく。</p>
                <p className="mt-2">(ii) <InlineMath math="x" /> の基本近傍は <InlineMath math="\mathcal{M}" /> に属する：<InlineMath math="\alpha \in \Lambda" /> と、<InlineMath math="x_\alpha" /> を含む開集合 <InlineMath math="U \subset X_\alpha" /> をとる。任意の <InlineMath math="M \in \mathcal{M}" /> について、<InlineMath math="x_\alpha \in \overline{p_\alpha(M)}" /> より <InlineMath math="U \cap p_\alpha(M) \neq \emptyset" /> であり、<InlineMath math="p_\alpha(m) \in U" /> となる <InlineMath math="m \in M" /> がある。すなわち <InlineMath math="p_\alpha^{-1}(U)" /> は <InlineMath math="\mathcal{M}" /> のすべての元と交わるので、Lemma 7.4-2 (2) より <InlineMath math="p_\alpha^{-1}(U) \in \mathcal{M}" /> である。Lemma 7.4-2 (1) より、このような集合の有限個の共通部分</p>
                <BlockMath math="W = p_{\alpha_1}^{-1}(U_1) \cap \dots \cap p_{\alpha_k}^{-1}(U_k)" />
                <p className="mt-2">も <InlineMath math="\mathcal{M}" /> に属する。</p>
                <p className="mt-2">(iii) 結論：積位相の定義（Definition 5.2-2）より、<InlineMath math="x" /> の任意の近傍は (ii) の形の <InlineMath math="W" /> を含む。<InlineMath math="W \in \mathcal{M}" /> と <InlineMath math="F \in \mathcal{F} \subset \mathcal{M}" /> は、<InlineMath math="\mathcal{M}" /> の有限交叉性より交わる。よって <InlineMath math="x" /> の任意の近傍は <InlineMath math="F" /> と交わり、<InlineMath math="x \in \overline{F} = F" /> である。これがすべての <InlineMath math="F \in \mathcal{F}" /> について成り立つから、<InlineMath math="\displaystyle x \in \bigcap_{F \in \mathcal{F}} F" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                有限集合はコンパクトですから（Proposition 7.1-1）、チコノフの定理から、有限集合の無限個の積もコンパクトであることが分かります。積位相と箱位相（Example 5.2-4）の違いも、この例ではっきり現れます。
            </p>

            <ContentBox type="example" title="Example 7.4-3 (2点空間の可算無限積)">
                <p>2点集合 <InlineMath math="\{0, 1\}" /> に離散位相を入れると、有限集合であるからコンパクトである（Proposition 7.1-1）。チコノフの定理より、0 と 1 からなる数列全体</p>
                <BlockMath math="\{0, 1\}^{\mathbb{N}} = \prod_{n \geq 1} \{0, 1\}" />
                <p className="mt-2">は積位相に関してコンパクトである。</p>
                <p className="mt-2">一方、箱位相では、各点 <InlineMath math="a = (a_n)" /> について <InlineMath math="\displaystyle \{a\} = \prod_{n \geq 1} \{a_n\}" /> が開集合になる。したがって箱位相は離散位相であり、無限集合 <InlineMath math="\{0, 1\}^{\mathbb{N}}" /> の1点集合からなる開被覆は有限部分被覆をもたない。箱位相に関しては、コンパクトでないことが確認できる。</p>
            </ContentBox>

            <p>
                有限積と無限積で、証明の方法と使う道具がどう違うかを整理しておきます。
            </p>

            <ContentBox type="remark" title="有限積と無限積の違い">
                <p>有限積のコンパクト性（Proposition 7.4-1）はチューブ補題だけで示せますが、無限積のコンパクト性（チコノフの定理）にはツォルンの補題が必要です。また、積位相の代わりに箱位相を使うと、Example 7.4-3 のように無限積のコンパクト性は失われます。積位相が「自然な」位相であることの、一つの根拠になっています。</p>
            </ContentBox>

            <p>
                チコノフの定理と集合論の公理との関係にも触れておきます。
            </p>

            <ContentBox type="remark" title="選択公理との関わり">
                <p>
                    チコノフの定理（Tychonoff's theorem）は、<b>選択公理（axiom of choice）</b>と同値であることが知られています（ケリー、1950年）。
                    トポロジーの定理が集合論の根本的な公理と結びついている深い例であり、関数解析学などで弱位相のコンパクト性を示す際の基礎になっています（関数解析）。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「積空間のコンパクト性とチコノフの定理」を学びました。大切な点を次に整理します。続く §7.5 では「ハイネ＝ボレルの定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><b>チューブ補題</b>：<InlineMath math="Y" /> がコンパクトならば、<InlineMath math="\{x_0\} \times Y" /> を含む開集合は、ある <InlineMath math="U \times Y" /> を含む。<InlineMath math="Y" /> がコンパクトでないと成り立たない。</li>
                    <li>有限個のコンパクト空間の積はコンパクトであり、空でない空間の積がコンパクトであることと各成分がコンパクトであることは同値である。</li>
                    <li>極大な有限交叉族は、有限個の共通部分と、すべての元と交わる集合を含む。その存在はツォルンの補題による。</li>
                    <li><b>チコノフの定理</b>：任意個のコンパクト空間の積は、積位相に関してコンパクトである。箱位相では成り立たない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
