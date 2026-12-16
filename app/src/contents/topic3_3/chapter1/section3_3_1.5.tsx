import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_5_1 } from '../figures/Figures';

export default function BorelAndLebesgueMeasurableSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.4 で、ボレル集合族 <InlineMath math="\mathcal{B}(\mathbb{R})" /> がルベーグ可測集合族 <InlineMath math="\mathcal{L}" /> に含まれることを示しました。この節では、この包含が真であること、さらに <InlineMath math="\mathcal{L}" /> も <InlineMath math="2^{\mathbb{R}}" /> 全体ではないことを示します。つまり、次の2つの真の包含が成り立ちます。
            </p>
            <BlockMath math="\mathcal{B}(\mathbb{R}) \subsetneq \mathcal{L} \subsetneq 2^{\mathbb{R}}" />
            <p className="leading-relaxed">
                2つ目は選択公理を使ったヴィタリの構成で、1つ目はカントール集合とカントール関数を使って示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非可測集合の存在</h2>

            <p className="leading-relaxed">
                ルベーグ測度は平行移動で不変で、可算加法的です（Proposition 1.4-2）。この2つの性質を両立させたまま、すべての部分集合に測度を与えることはできません。その証拠となる集合を、選択公理を使って作ります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (ヴィタリの定理)">
                <p>ルベーグ可測でない <InlineMath math="\mathbb{R}" /> の部分集合が存在する。すなわち <InlineMath math="\mathcal{L} \neq 2^{\mathbb{R}}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[0, 1]" /> 上の関係 <InlineMath math="x \sim y" /> を <InlineMath math="x - y \in \mathbb{Q}" /> で定めると、これは同値関係である。選択公理により、各同値類からちょうど1点ずつ選んだ集合 <InlineMath math="V \subset [0, 1]" /> がとれる。これを<b>ヴィタリ集合（Vitali set）</b>という。</p>
                <p><InlineMath math="\mathbb{Q} \cap [-1, 1]" /> の元を <InlineMath math="r_1, r_2, \dots" /> と並べ、<InlineMath math="V_n = V + r_n" /> とおく。次の3つを確かめる。</p>
                <p>(a) <InlineMath math="V_n" /> は互いに素である。<InlineMath math="v + r_n = w + r_m" />（<InlineMath math="v, w \in V" />）ならば <InlineMath math="v - w = r_m - r_n \in \mathbb{Q}" /> なので <InlineMath math="v \sim w" /> であり、<InlineMath math="V" /> は各同値類から1点しか含まないので <InlineMath math="v = w" />、したがって <InlineMath math="r_n = r_m" /> である。</p>
                <p>(b) <InlineMath math="[0, 1] \subset \bigcup V_n" /> である。<InlineMath math="x \in [0, 1]" /> に対し、<InlineMath math="x" /> の同値類の代表 <InlineMath math="v \in V" /> をとると、<InlineMath math="x - v \in \mathbb{Q}" /> かつ <InlineMath math="|x - v| \le 1" /> なので、ある <InlineMath math="n" /> で <InlineMath math="x - v = r_n" />、すなわち <InlineMath math="x \in V_n" /> である。</p>
                <p>(c) <InlineMath math="\bigcup V_n \subset [-1, 2]" /> である。これは <InlineMath math="V \subset [0, 1]" /> と <InlineMath math="|r_n| \le 1" /> から従う。</p>
                <p><InlineMath math="V" /> が可測であると仮定する。Proposition 1.4-2 より <InlineMath math="V_n" /> も可測で <InlineMath math="\lambda(V_n) = \lambda(V)" /> である。(a)〜(c) と単調性・可算加法性より</p>
                <BlockMath math="1 \le \lambda\Bigl(\bigcup_n V_n\Bigr) = \sum_{n=1}^\infty \lambda(V) \le 3" />
                <p>となる。右の和は <InlineMath math="\lambda(V) = 0" /> ならば <InlineMath math="0" />、<InlineMath math="\lambda(V) > 0" /> ならば <InlineMath math="\infty" /> なので、どちらの場合も矛盾する。よって <InlineMath math="V" /> は可測でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                ヴィタリ集合は「外から見ると正の大きさをもつのに、内側に測れる部分がまったくない」集合です。この性質を数値で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.5-1 (ヴィタリ集合の外測度と可測な部分集合)">
                <p><InlineMath math="V" /> と <InlineMath math="r_n" /> を Theorem 1.5-1 の証明のものとする。</p>
                <p>(1) <InlineMath math="[0, 1] \subset \bigcup (V + r_n)" /> と、外測度の劣加法性と平行移動不変性（Proposition 1.4-2 の証明）より</p>
                <BlockMath math="1 \le \sum_{n=1}^\infty \lambda^*(V + r_n) = \sum_{n=1}^\infty \lambda^*(V)" />
                <p>である。よって <InlineMath math="\lambda^*(V) > 0" /> である。</p>
                <p>(2) 一方、<InlineMath math="E \subset V" /> がルベーグ可測ならば、<InlineMath math="E + r_n \subset V + r_n" /> は互いに素で <InlineMath math="[-1, 2]" /> に含まれるので</p>
                <BlockMath math="\sum_{n=1}^\infty \lambda(E) = \lambda\Bigl(\bigcup_n (E + r_n)\Bigr) \le 3" />
                <p>となり、<InlineMath math="\lambda(E) = 0" /> である。<InlineMath math="V" /> の可測な部分集合はすべて零集合である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ヴィタリの議論は <InlineMath math="[0, 1]" /> に限りません。正の測度をもつ集合なら、どこにでも非可測集合が潜んでいます。
            </p>

            <ContentBox type="corollary" title="Corollary 1.5-1 (正測度集合は非可測集合を含む)">
                <p><InlineMath math="A \in \mathcal{L}" />、<InlineMath math="\lambda(A) > 0" /> ならば、<InlineMath math="A" /> はルベーグ可測でない部分集合をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> を Theorem 1.5-1 のヴィタリ集合とする。<InlineMath math="\mathbb{R}" /> 上の関係 <InlineMath math="x - y \in \mathbb{Q}" /> の同値類はすべて <InlineMath math="[0, 1]" /> と交わるので、<InlineMath math="V" /> は <InlineMath math="\mathbb{R}" /> 全体での各同値類の代表系でもある。Theorem 1.5-1 の (a)、(b) と同じ議論により、<InlineMath math="\mathbb{R}" /> は互いに素な可算個の集合の和に分かれる。</p>
                <BlockMath math="\mathbb{R} = \bigcup_{q \in \mathbb{Q}} (V + q)" />
                <p>よって <InlineMath math="\displaystyle A = \bigcup_q (A \cap (V + q))" /> である。すべての <InlineMath math="A \cap (V + q)" /> が可測であると仮定する。<InlineMath math="E_q = (A \cap (V + q)) - q" /> は Proposition 1.4-2 より <InlineMath math="V" /> の可測な部分集合なので、Example 1.5-1 (2) より <InlineMath math="\lambda(E_q) = 0" /> であり、<InlineMath math="\lambda(A \cap (V + q)) = 0" /> である。可算加法性から <InlineMath math="\lambda(A) = 0" /> となり、仮定に反する。よって、ある <InlineMath math="q" /> について <InlineMath math="A \cap (V + q)" /> は可測でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、測度 <InlineMath math="0" /> の集合には非可測な部分集合がありません。具体的な集合で、どちらの場合にあたるかを確かめます。
            </p>

            <ContentBox type="example" title="Example 1.5-2 (具体的な適用)">
                <p>(1) <InlineMath math="A = [0, 1]" /> の場合は、ヴィタリ集合 <InlineMath math="V" /> 自身が非可測な部分集合である。</p>
                <p>(2) <InlineMath math="A = [5, 7]" /> は <InlineMath math="\lambda(A) = 2 > 0" /> なので、Corollary 1.5-1 より非可測な部分集合をもつ。証明をたどると、ある有理数 <InlineMath math="q" /> について <InlineMath math="[5, 7] \cap (V + q)" /> が非可測である。<InlineMath math="V + q \subset [q, q + 1]" /> なので、そのような <InlineMath math="q" /> は <InlineMath math="[4, 7]" /> の中にある。</p>
                <p>(3) 一方、測度 <InlineMath math="0" /> の集合（たとえば <InlineMath math="\mathbb{Q}" />）は、完備性（Proposition 1.4-3）によりすべての部分集合が可測であり、非可測集合を含まない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カントール関数</h2>

            <p className="leading-relaxed">
                ボレル集合でないルベーグ可測集合を作るには、測度 <InlineMath math="0" /> のカントール集合（Example 1.4-7）を、測度が正の集合へ「同相に引き伸ばす」写像が必要です。その材料が、カントール集合上で3進展開を2進展開に読み替える関数です。この関数は §6.5 でも、微分積分学の基本定理が成り立たない例として再び登場します。
            </p>

            <ContentBox type="definition" title="Definition 1.5-1 (カントール関数)">
                <p><InlineMath math="C" /> をカントール集合とする。<InlineMath math="x \in C" /> を、桁が <InlineMath math="0" /> と <InlineMath math="2" /> だけの3進展開 <InlineMath math="\displaystyle x = \sum_k d_k 3^{-k}" /> で表し、</p>
                <BlockMath math="c(x) = \sum_{k=1}^\infty \frac{d_k}{2} \, 2^{-k}" />
                <p>とおく（桁 <InlineMath math="2" /> を <InlineMath math="1" /> に置き換えて2進展開と読む）。<InlineMath math="x \notin C" /> ならば、<InlineMath math="x" /> は取り除かれた開区間 <InlineMath math="(a, b)" />（<InlineMath math="a, b \in C" />）のどれか1つに属するので、<InlineMath math="c(x) = c(a)" /> とおく。こうして得られる <InlineMath math="c: [0, 1] \to [0, 1]" /> を<b>カントール関数（カントール＝ルベーグ関数、悪魔の階段、Cantor function）</b>という。</p>
                <p>取り除かれた区間の端点は <InlineMath math="a = 0.d_1 \dots d_{n-1} 0222\dots_{(3)}" />、<InlineMath math="b = 0.d_1 \dots d_{n-1} 2000\dots_{(3)}" /> の形であり、</p>
                <BlockMath math="c(a) = s + \sum_{k > n} 2^{-k} = s + 2^{-n} = c(b)" />
                <p>（<InlineMath math="s" /> は最初の <InlineMath math="n - 1" /> 桁の寄与）となるので、<InlineMath math="c" /> は区間 <InlineMath math="[a, b]" /> 上で一定である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-3 (カントール関数の値の計算)">
                <p>(1) <InlineMath math="1/3 = 0.0222\dots_{(3)}" /> より <InlineMath math="c(1/3) = 0.0111\dots_{(2)} = 1/2" /> である。<InlineMath math="2/3 = 0.2_{(3)}" /> より <InlineMath math="c(2/3) = 0.1_{(2)} = 1/2" /> であり、区間 <InlineMath math="(1/3, 2/3)" /> 上で <InlineMath math="c = 1/2" /> である。</p>
                <p>(2) <InlineMath math="1/4 = 0.020202\dots_{(3)}" />（<InlineMath math="\displaystyle \sum_{m \ge 1} 2 \cdot 9^{-m} = 2/8" /> で確かめられる）は <InlineMath math="C" /> に属し、<InlineMath math="\displaystyle c(1/4) = 0.010101\dots_{(2)} = \sum_{m \ge 1} 4^{-m} = 1/3" /> である。</p>
                <p>(3) <InlineMath math="2/9 = 0.02_{(3)}" /> より <InlineMath math="c(2/9) = 0.01_{(2)} = 1/4" /> であり、区間 <InlineMath math="(1/9, 2/9)" /> 上で <InlineMath math="c = 1/4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>カントール関数 <InlineMath math="c" />。<InlineMath math="c(1/3)=c(2/3)=1/2" />、<InlineMath math="c(2/9)=1/4" />、<InlineMath math="c(1/4)=1/3" /> であり、取り除かれた区間の上で定数になる。</>}>
                <Fig1_5_1 />
            </Figure>

            <p className="leading-relaxed">
                グラフを描くと、取り除かれた区間で水平になる無数の段からなる「階段」になります。それでいて、次に示すように連続です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (カントール関数の基本性質)">
                <p>カントール関数 <InlineMath math="c" /> は単調増加な連続関数で、<InlineMath math="c(0) = 0" />、<InlineMath math="c(1) = 1" />、<InlineMath math="c(C) = [0, 1]" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>端点の値</b>：<InlineMath math="0 = 0.000\dots_{(3)}" />、<InlineMath math="1 = 0.222\dots_{(3)}" /> より <InlineMath math="c(0) = 0" />、<InlineMath math="c(1) = 0.111\dots_{(2)} = 1" /> である。</p>
                <p><b>全射性</b>：<InlineMath math="y \in [0, 1]" /> を2進展開 <InlineMath math="y = \sum b_k 2^{-k}" />（<InlineMath math="b_k \in \{0, 1\}" />）で表し、<InlineMath math="x = \sum 2b_k 3^{-k}" /> とおくと、<InlineMath math="x \in C" /> で <InlineMath math="c(x) = y" /> である。よって <InlineMath math="c(C) = [0, 1]" /> である。</p>
                <p><b>単調性</b>：<InlineMath math="x < y" />、<InlineMath math="x, y \in C" /> とし、桁 <InlineMath math="0, 2" /> の展開が初めて異なる桁を <InlineMath math="k" /> とする。<InlineMath math="x < y" /> より <InlineMath math="x" /> の第 <InlineMath math="k" /> 桁は <InlineMath math="0" />、<InlineMath math="y" /> の第 <InlineMath math="k" /> 桁は <InlineMath math="2" /> である。最初の <InlineMath math="k - 1" /> 桁の寄与を <InlineMath math="s" /> とすると</p>
                <BlockMath math="c(x) \le s + \sum_{j > k} 2^{-j} = s + 2^{-k} \le c(y)" />
                <p>である。<InlineMath math="C" /> の外では、<InlineMath math="c" /> は取り除かれた区間の端点での値と等しく定めたので、単調性は <InlineMath math="[0, 1]" /> 全体で保たれる。</p>
                <p><b>連続性</b>：単調増加関数 <InlineMath math="c" /> が点 <InlineMath math="x_0" /> で不連続ならば、左極限 <InlineMath math="c(x_0 -)" /> と右極限 <InlineMath math="c(x_0 +)" /> の少なくとも一方が <InlineMath math="c(x_0)" /> と異なり、開区間 <InlineMath math="(c(x_0 -), c(x_0))" /> または <InlineMath math="(c(x_0), c(x_0 +))" /> の値を <InlineMath math="c" /> はとらない。しかし <InlineMath math="c([0, 1]) = [0, 1]" /> なので、そのような値の隙間はありえない。よって <InlineMath math="c" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                カントール関数は、カントール集合の外では一定です。そこで、恒等関数を加えて狭義単調にした関数を考えると、カントール集合の像が正の測度をもつようになります。
            </p>

            <ContentBox type="example" title={<span>Example 1.5-4 (写像 <InlineMath math="h(x) = x + c(x)" />)</span>}>
                <p><InlineMath math="h(x) = x + c(x)" /> とおく。<InlineMath math="x" /> は狭義単調増加、<InlineMath math="c" /> は単調増加なので <InlineMath math="h" /> は狭義単調増加であり、連続で <InlineMath math="h(0) = 0" />、<InlineMath math="h(1) = 2" /> である。中間値の定理より <InlineMath math="h" /> は <InlineMath math="[0, 1]" /> から <InlineMath math="[0, 2]" /> への連続な全単射であり、コンパクト空間からハウスドルフ空間への連続な全単射なので同相写像である（位相空間論）。</p>
                <p>取り除かれた開区間 <InlineMath math="(a, b)" /> 上では <InlineMath math="c" /> が一定値 <InlineMath math="\gamma" /> をとるので、<InlineMath math="h((a, b)) = (a + \gamma, b + \gamma)" /> は同じ長さの開区間である。たとえば <InlineMath math="h((1/3, 2/3)) = (5/6, 7/6)" /> である。<InlineMath math="h" /> は単射なので、これらの像は互いに素であり、</p>
                <BlockMath math="\lambda(h([0, 1] \setminus C)) = \lambda([0, 1] \setminus C) = 1" />
                <p>である。<InlineMath math="h(C) = [0, 2] \setminus h([0, 1] \setminus C)" /> なので、<InlineMath math="\lambda(h(C)) = 2 - 1 = 1" /> となる。測度 <InlineMath math="0" /> の集合 <InlineMath math="C" /> が、同相写像で測度 <InlineMath math="1" /> の集合に移った。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\mathcal{B}(\mathbb{R})" /> と <InlineMath math="\mathcal{L}" /> の違い</h2>

            <p className="leading-relaxed">
                同相写像は開集合を開集合に移すので、ボレル集合をボレル集合に移します。一方、ルベーグ可測性は測度に依存する性質なので、同相写像で保たれるとは限りません。この食い違いを利用して、ボレル集合でないルベーグ可測集合を作ります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.5-2 (包含関係)">
                <p><InlineMath math="\mathcal{B}(\mathbb{R}) \subsetneq \mathcal{L}" /> である。すなわち、ボレル集合でないルベーグ可測集合が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>包含 <InlineMath math="\mathcal{B}(\mathbb{R}) \subset \mathcal{L}" /> は Theorem 1.4-1 で示した。</p>
                <p><b>Step 1（同相写像はボレル集合を保つ）</b>：<InlineMath math="h" /> を Example 1.5-4 の同相写像とし、<InlineMath math="g = h^{-1}: [0, 2] \to [0, 1]" /> とする。<InlineMath math="\mathcal{S} = \{B \subset [0, 1] \mid g^{-1}(B) \in \mathcal{B}(\mathbb{R})\}" /> は、逆像が補集合と和集合を保つことから <InlineMath math="[0, 1]" /> 上の <InlineMath math="\sigma" />-加法族であり、<InlineMath math="g" /> の連続性から <InlineMath math="[0, 1]" /> の開集合を含む。よって <InlineMath math="[0, 1]" /> に含まれるボレル集合 <InlineMath math="B" /> について <InlineMath math="h(B) = g^{-1}(B)" /> はボレル集合である。</p>
                <p><b>Step 2（集合の構成）</b>：Example 1.5-4 より <InlineMath math="\lambda(h(C)) = 1 > 0" /> なので、Corollary 1.5-1 により <InlineMath math="h(C)" /> はルベーグ可測でない部分集合 <InlineMath math="W" /> をもつ。<InlineMath math="M = h^{-1}(W)" /> とおくと <InlineMath math="M \subset C" /> である。<InlineMath math="\lambda(C) = 0" /> とルベーグ測度の完備性（Proposition 1.4-3）より、<InlineMath math="M" /> はルベーグ可測である。</p>
                <p><b>Step 3（ボレル集合でないこと）</b>：<InlineMath math="M" /> がボレル集合ならば、Step 1 より <InlineMath math="W = h(M)" /> もボレル集合であり、したがってルベーグ可測である。これは <InlineMath math="W" /> の選び方に反する。よって <InlineMath math="M \in \mathcal{L} \setminus \mathcal{B}(\mathbb{R})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の Step 1 で使った「連続写像による逆像はボレル集合を保つ」という事実は、第2章で可測関数を扱うときの基本的な道具になります。具体的な集合で確認しておきます。
            </p>

            <ContentBox type="example" title="Example 1.5-5 (ボレル集合の像の確認)">
                <p>Example 1.5-4 の <InlineMath math="h" /> と <InlineMath math="g = h^{-1}" /> について、<InlineMath math="A \subset [0, 1]" /> ならば</p>
                <BlockMath math="h(A) = \{y \in [0, 2] \mid g(y) \in A\} = g^{-1}(A)" />
                <p>である。たとえば <InlineMath math="c(1/3) = c(2/3) = 1/2" /> より、開区間 <InlineMath math="(1/3, 2/3)" /> の像は開区間 <InlineMath math="(5/6, 7/6)" /> であり、<InlineMath math="[0, 1]" /> の相対開集合 <InlineMath math="[0, 1/3)" /> の像は <InlineMath math="[0, 2]" /> の相対開集合 <InlineMath math="[0, 5/6)" /> である。また <InlineMath math="c(1/4) = 1/3" /> より <InlineMath math="h(\{1/4\}) = \{7/12\}" /> であり、<InlineMath math="h" /> は単射なので差集合を保ち、</p>
                <BlockMath math="h([0, 1/3) \setminus \{1/4\}) = [0, 5/6) \setminus \{7/12\}" />
                <p>はボレル集合である。一般のボレル集合の像がボレル集合になることを、こうした操作の積み重ねで直接示すのは難しいが、Step 1 のように「逆像がボレル集合になる集合の族は <InlineMath math="\sigma" />-加法族である」という議論を使えば一度に示せる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                非可測集合の存在は選択公理に依存していました。この依存関係は、集合論のより深い結果によって明らかにされています。
            </p>

            <ContentBox type="remark" title="選択公理の役割とソロヴェイのモデル">
                <p>ヴィタリの構成では、各同値類から1点を選ぶために選択公理を使いました。ソロヴェイ（1970年）は、選択公理を可算個の選択に弱めた集合論のモデルで、<InlineMath math="\mathbb{R}" /> のすべての部分集合がルベーグ可測になるものを構成しました（到達不能基数の存在を仮定します）。したがって、非可測集合の存在を示すには選択公理のような強い仮定が本質的に必要です。実際の解析で現れる集合は、ほとんどがボレル集合かその変形なので、非可測集合が問題になることはまずありません。それでも、非可測集合の存在は「なぜ <InlineMath math="\sigma" />-加法族という制限を課すのか」に対する答えになっています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ボレル集合族とルベーグ可測集合」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.6 では「測度空間の完備化」を扱います。
            </p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>選択公理を使うと、ルベーグ可測でない集合（ヴィタリ集合）が作れる。正の測度をもつ可測集合は、必ず非可測な部分集合をもつ。</li>
                    <li>カントール関数は、カントール集合の3進展開を2進展開に読み替えて得られる、単調増加な連続関数である。</li>
                    <li><InlineMath math="h(x) = x + c(x)" /> は同相写像で、測度 <InlineMath math="0" /> のカントール集合を測度 <InlineMath math="1" /> の集合に移す。</li>
                    <li>同相写像はボレル集合を保つが、ルベーグ可測性は保たない。これを使って <InlineMath math="\mathcal{B}(\mathbb{R}) \subsetneq \mathcal{L} \subsetneq 2^{\mathbb{R}}" /> が示される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
