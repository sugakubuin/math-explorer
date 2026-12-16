import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421g } from '../figures/Figures';

export default function TuringDegrees() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">互いにチューリング簡約できる集合は、同じ量の情報をもっていると考えられます。この同値類を次数と呼びます。次数の全体がどんな順序構造をもつかを調べるのが、次数の理論です。</p>

            <p className="leading-relaxed">再帰的集合の次数が最小で、停止集合の次数はその上にあります。では、再帰的可算集合の次数は、この2つだけなのでしょうか。ポストが1944年に提出したこの問題は、12年後に新しい証明技法によって解かれました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数とジャンプ</h2>

            <p className="leading-relaxed">前の節の簡約を順序にします。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (チューリング次数)">
                <p><InlineMath math="A \leq_T B" /> かつ <InlineMath math="B \leq_T A" /> のとき <InlineMath math="A \equiv_T B" /> と書く。この同値関係の同値類を<b>チューリング次数</b>（Turing degree、次数 degree）といい、<InlineMath math="\deg A" /> と書く。<InlineMath math="\deg A \leq \deg B" /> を <InlineMath math="A \leq_T B" /> で定める。再帰的集合の次数を <InlineMath math="\mathbf{0}" />、<InlineMath math="\deg K" /> を <InlineMath math="\mathbf{0}'" /> と書く。再帰的可算集合を含む次数を<b>再帰的可算次数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (合併の次数)">
                <p><InlineMath math="A \oplus B = \{ 2x : x \in A \} \cup \{ 2x + 1 : x \in B \}" /> とする。偶数と奇数を見分ければ <InlineMath math="A" /> と <InlineMath math="B" /> の質問に答えられるので、<InlineMath math="A, B \leq_T A \oplus B" /> である。また <InlineMath math="A, B \leq_T C" /> なら <InlineMath math="A \oplus B \leq_T C" /> である。よって <InlineMath math="\deg (A \oplus B)" /> は2つの次数の上限である。</p>
            </ContentBox>

            <p className="leading-relaxed">神託のある機械にも番号があるので、相対化した停止問題が考えられます。</p>

            <ContentBox type="definition" title="Definition 2.5-2 (ジャンプ)">
                <p>集合 <InlineMath math="A" /> に対し、次の集合を <InlineMath math="A" /> の<b>ジャンプ</b>（jump、跳躍）という。<InlineMath math="A" /> に <InlineMath math="n" /> 回ジャンプを施したものを <InlineMath math="A^{(n)}" /> と書く。</p>
                <BlockMath math="A' = \{ x : \Phi_x^A(x) \downarrow \}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-2 (空集合のジャンプ)">
                <p>神託が空集合のとき、質問の答えは常に「属さない」なので、神託機械は普通の機械と同じ力をもつ。パラメータ定理の形で番号を変換できるので、<InlineMath math="\emptyset' \equiv_m K" /> である。よって <InlineMath math="\mathbf{0}' = \deg \emptyset'" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ジャンプが本当に次数を上げることは、相対化した対角線論法で示します。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (ジャンプの定理)">
                <p>任意の集合 <InlineMath math="A" /> について <InlineMath math="A <_T A'" /> である。また <InlineMath math="A \leq_T B" /> ならば <InlineMath math="A' \leq_m B'" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>「<InlineMath math="x \in A" /> なら停止し、そうでなければ停止しない」神託機械の番号は <InlineMath math="x" /> から計算できるので、<InlineMath math="A \leq_m A'" /> である。<InlineMath math="A' \leq_T A" /> と仮定する。「<InlineMath math="x \in A'" /> なら停止せず、そうでなければ <InlineMath math="0" /> を返す」神託機械がつくれるので、その番号を <InlineMath math="e" /> とすると <InlineMath math="e \in A' \iff \Phi_e^A(e) \downarrow \iff e \notin A'" /> となり矛盾する。</p>
                <p className="mt-2">後半を示す。<InlineMath math="A \leq_T B" /> なら、神託 <InlineMath math="A" /> への質問を <InlineMath math="B" /> を使う部分プログラムに置き換えられる。番号 <InlineMath math="x" /> のプログラムを書き換えた「入力を無視して <InlineMath math="\Phi_x^A(x)" /> を神託 <InlineMath math="B" /> で実行する」プログラムの番号 <InlineMath math="r(x)" /> は <InlineMath math="x" /> から再帰的に求まり、<InlineMath math="x \in A' \iff r(x) \in B'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ジャンプを繰り返すと、いくらでも難しい問題の列 <InlineMath math="\emptyset, \emptyset', \emptyset'', \dots" /> が得られます。これは次の節で、論理式の複雑さと対応します。</p>

            <Figure label="Figure 2.5-1" caption={<>次数の順序の一部。<InlineMath math="A" /> と <InlineMath math="B" /> はフリードバーグ＝ムチニクの定理の集合</>}>
                <Fig421g />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポストの問題</h2>

            <p className="leading-relaxed">再帰的可算次数はすべて <InlineMath math="\mathbf{0}'" /> 以下です。<InlineMath math="\mathbf{0}" /> と <InlineMath math="\mathbf{0}'" /> の間に、別の再帰的可算次数があるかという問いを、<b>ポストの問題</b>（Post's problem）といいます。答えは肯定的で、比較できない2つの再帰的可算集合が作れます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (フリードバーグ＝ムチニクの定理)">
                <p>再帰的可算集合 <InlineMath math="A, B" /> で、<InlineMath math="A \not\leq_T B" /> かつ <InlineMath math="B \not\leq_T A" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A, B" /> の要素を段階 <InlineMath math="s = 0, 1, 2, \dots" /> で少しずつ追加する。段階 <InlineMath math="s" /> の時点の有限集合を <InlineMath math="A_s, B_s" /> とする。満たすべき要求は次の2種類で、番号の小さいほど優先する。<InlineMath math="R_{2e}" /> は「<InlineMath math="\chi_A \neq \Phi_e^B" />」、<InlineMath math="R_{2e+1}" /> は「<InlineMath math="\chi_B \neq \Phi_e^A" />」である。各要求 <InlineMath math="R_i" /> は、<InlineMath math="\langle i, k \rangle" /> の形の数から<b>目印</b> <InlineMath math="x" /> を1つもつ。</p>
                <p className="mt-2">段階 <InlineMath math="s" /> では、次を行う。まず目印のない要求 <InlineMath math="R_i" />（<InlineMath math="i \leq s" />）に、これまでに現れたどの数（計算が使った上限も含む）よりも大きい目印を与える。<InlineMath math="R_{2e}" /> が注意を必要とするのは、まだ行動していなくて、神託 <InlineMath math="B_s" /> のもとで <InlineMath math="\Phi_e^{B_s}(x)" /> が <InlineMath math="s" /> ステップ以内に停止して値 <InlineMath math="0" /> を返すときである（<InlineMath math="R_{2e+1}" /> は <InlineMath math="A" /> と <InlineMath math="B" /> を入れ替える）。そのような要求があれば、最も優先度の高いもの <InlineMath math="R_i" /> が行動する。すなわち <InlineMath math="x" /> を <InlineMath math="A" />（または <InlineMath math="B" />）に加え、<InlineMath math="R_i" /> より低い順位の要求の目印と行動の記録を取り消す。<InlineMath math="x" /> を加える条件は再帰的に判定できるので、<InlineMath math="A, B" /> は再帰的可算である。</p>
                <p className="mt-2">各要求は有限回しか行動しない。<InlineMath math="R_0" /> は取り消されないので、行動は高々1回である。<InlineMath math="R_i" /> より高い順位の要求がすべて行動し終えた後は、<InlineMath math="R_i" /> は取り消されず、高々1回行動する。よって各 <InlineMath math="R_i" /> は、ある段階以後は固定した目印 <InlineMath math="x" /> をもつ。</p>
                <p className="mt-2"><InlineMath math="R_{2e}" /> が満たされることを示す。<InlineMath math="x \in A" /> とすると、<InlineMath math="R_{2e}" /> は段階 <InlineMath math="s" /> で行動し、その計算は <InlineMath math="B_s" /> のある上限より小さい部分だけを使う。行動後に <InlineMath math="B" /> に加わる数は、低い順位の要求の新しい目印であり、その上限より大きい。高い順位の要求はもう行動しない。よって <InlineMath math="\Phi_e^B(x) = 0 \neq 1 = \chi_A(x)" /> である。<InlineMath math="x \notin A" /> とする。<InlineMath math="\Phi_e^B(x) = 0" /> であれば、使用原理により、十分大きい <InlineMath math="s" /> で <InlineMath math="\Phi_e^{B_s}(x) = 0" /> が <InlineMath math="s" /> ステップ以内に成り立ち、<InlineMath math="R_{2e}" /> が行動して <InlineMath math="x" /> は <InlineMath math="A" /> に入る。これは矛盾だから、<InlineMath math="\Phi_e^B(x) \neq 0 = \chi_A(x)" /> である。<InlineMath math="R_{2e+1}" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の構成が具体的にどう進むかを、最初の要求について追ってみます。</p>

            <ContentBox type="example" title="Example 2.5-3 (最初の要求の動き)">
                <p><InlineMath math="R_0" /> の目印が <InlineMath math="x" /> とする。<InlineMath math="\Phi_0^{B_s}(x)" /> がどの段階でも停止しなければ、<InlineMath math="x" /> は <InlineMath math="A" /> に入らず、<InlineMath math="\Phi_0^B(x)" /> も停止しないので要求は満たされる。ある段階で <InlineMath math="0" /> を返せば <InlineMath math="x" /> を <InlineMath math="A" /> に加え、使用より小さい数が <InlineMath math="B" /> に入らないように守る。どちらの場合も食い違いが残る。</p>
            </ContentBox>

            <p className="leading-relaxed">比較できない2つの集合があれば、直ちに次の結論が得られます。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (中間の次数)">
                <p><InlineMath math="\mathbf{0}" /> と <InlineMath math="\mathbf{0}'" /> の間に、どちらとも異なる再帰的可算次数がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定理の <InlineMath math="A, B" /> をとる。<InlineMath math="A" /> は再帰的可算なので <InlineMath math="A \leq_T K" /> である。<InlineMath math="A" /> が再帰的なら <InlineMath math="A \leq_T B" /> となるので、<InlineMath math="A" /> は再帰的でない。<InlineMath math="A \equiv_T K" /> なら <InlineMath math="B \leq_T K \leq_T A" /> となるので、<InlineMath math="A <_T K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この2つの集合から、次数の順序が一直線ではないことも分かります。</p>

            <ContentBox type="example" title="Example 2.5-4 (上限の位置)">
                <p><InlineMath math="A \oplus B" /> は <InlineMath math="A, B" /> より真に上にある再帰的可算集合である。<InlineMath math="A \oplus B \leq_T A" /> なら <InlineMath math="B \leq_T A" /> になってしまうからである。したがって再帰的可算次数の順序は直線的でなく、枝分かれしている。</p>
            </ContentBox>

            <p className="leading-relaxed">構成した集合が人工的であることは、次数の理論の興味深い特徴です。</p>

            <ContentBox type="remark" title="自然な中間次数はあるか">
                <p>定理の集合は、要求を満たすためだけに作られたものです。数学の中で自然に現れる再帰的可算な問題は、決定可能か <InlineMath math="\mathbf{0}'" /> の次数をもつかのどちらかであることがほとんどです。自然な定義で中間の次数をもつ問題が見つからない理由は、今も研究の対象になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">次数の全体は複雑な順序構造をもちます。要点をまとめます。</p>

            <p className="leading-relaxed">有限損傷優先法は、要求どうしが互いに邪魔をするのを許しながら、邪魔の回数を有限に抑える技法で、計算理論の多くの構成で使われます。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>チューリング次数は、相互に簡約できる集合の類で、ジャンプは次数を真に上げる。</li>
                    <li>有限損傷優先法により、比較不能な再帰的可算集合が作れる（フリードバーグ＝ムチニクの定理）。</li>
                    <li>したがって <InlineMath math="\mathbf{0}" /> と <InlineMath math="\mathbf{0}'" /> の間には再帰的可算次数がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
