import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function HierarchyTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの章では、問題を、必要な資源の量で分類してきました。時間や空間を増やせば、解ける問題が、本当に増えるのでしょうか。直観的には、増えそうに思えます。しかし、この「当たり前」のことは、証明が必要です。たとえば、時間が <InlineMath math="n^3" /> かかる問題の中には、時間 <InlineMath math="n" /> では、決して解けないものがあるはずです。</p>

            <p className="leading-relaxed">この節では、チューリングが停止問題の決定不能性で使った<b>対角化</b>の議論を、資源を制限した形に直して、時間と空間の階層定理を示します。資源を少し増やすだけで、解ける問題が真に増えます。この定理から、<InlineMath math="P \subsetneq \mathrm{EXP}" /> や、<InlineMath math="\mathrm{NL} \subsetneq \mathrm{PSPACE}" /> など、クラス間の真の包含関係が、はじめて得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構成可能関数と空間階層定理</h2>

            <p className="leading-relaxed">階層定理で、資源の上限を表す関数 <InlineMath math="t(n)" /> は、機械が、自分の計算の途中で「あと何ステップ使えるか」を数えられるように、あまりに複雑な関数であってはいけません。この条件を、構成可能性として定めます。空間については、Definition 3.2-1 で、すでに定めました。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (時間構成可能な関数)">
                <p>関数 <InlineMath math="t : \mathbb{N} \to \mathbb{N}" /> が、すべての <InlineMath math="n" /> について <InlineMath math="t(n) \ge n \log n" /> をみたし、入力 <InlineMath math="1^n" /> から <InlineMath math="t(n)" /> を 2 進法で書き出す決定性機械が、時間 <InlineMath math="O(t(n))" /> で動くとき、<InlineMath math="t" /> は<b>時間構成可能</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (n^k、2^n、n log n の構成可能性)">
                <p><InlineMath math="t(n) = n^k" />（<InlineMath math="k \ge 2" />）は、まず <InlineMath math="1^n" /> を左から読んで、2 進法のカウンタを 1 ずつ増やして <InlineMath math="n" /> を 2 進法で書く（時間 <InlineMath math="O(n)" />）。次に、<InlineMath math="n" /> を <InlineMath math="k - 1" /> 回かけ算する。<InlineMath math="n" /> は <InlineMath math="O(\log n)" /> ビットなので、筆算の時間は <InlineMath math="O(\log^2 n)" /> である。全体は <InlineMath math="O(n + \log^2 n) = O(n^k)" /> で、時間構成可能である。</p>
                <p className="mt-2"><InlineMath math="t(n) = 2^n" /> は、<InlineMath math="1" /> の後ろに <InlineMath math="n" /> 個の 0 を書けばよく、時間 <InlineMath math="O(n)" /> で足りる。<InlineMath math="t(n) = n \log_2 n" /> は、<InlineMath math="n" /> を 2 進法で書き（時間 <InlineMath math="O(n)" />）、その桁数 <InlineMath math="\lceil \log_2 n \rceil" /> を数えて、かけ算する（時間 <InlineMath math="O(\log^2 n)" />）ので、時間構成可能である。たとえば <InlineMath math="n = 8" /> のとき、<InlineMath math="n^3 = 512 = 1000000000_{(2)}" />、<InlineMath math="2^n = 256" />、<InlineMath math="n \log_2 n = 24" /> と書き出す。</p>
            </ContentBox>

            <p className="leading-relaxed">まず、空間の階層定理から始めます。時間の階層定理より、証明が簡単です。理由は、空間の模倣は、定数倍で済みますが、時間の模倣は、少しだけ余計にかかるからです。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (空間階層定理)">
                <p><InlineMath math="s_2" /> が空間構成可能で、<InlineMath math="s_1(n) = o(s_2(n))" /> ならば、次が成り立つ。</p>
                <BlockMath math="\mathrm{SPACE}(s_1) \subsetneq \mathrm{SPACE}(s_2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{SPACE}(s_2)" /> に属し、<InlineMath math="\mathrm{SPACE}(s_1)" /> に属さない言語 <InlineMath math="L" /> を、対角化で作る。決定性機械 <InlineMath math="D" /> を、入力 <InlineMath math="w" />（長さ <InlineMath math="n" />）に対して、次のように動かす。</p>
                <p>(1) <InlineMath math="s_2" /> が空間構成可能なので、作業テープに <InlineMath math="s_2(n)" /> 個のマスに印をつける。以後、この印の外には出ない（出ようとしたら拒否する）。</p>
                <p>(2) <InlineMath math="w" /> が、ある機械 <InlineMath math="M" /> の符号 <InlineMath math="\langle M \rangle" /> を用いて、<InlineMath math="w = \langle M \rangle 1 0^k" />（<InlineMath math="k \ge 0" />）と書けるかを調べる。最後の 1 より前を <InlineMath math="\langle M \rangle" /> と読むので、読み方は 1 通りに決まる。書けなければ拒否する。</p>
                <p>(3) <InlineMath math="M" /> を、入力 <InlineMath math="w" /> で模倣する。同時に、模倣したステップ数を、印の範囲に書いたカウンタで数える。<InlineMath math="M" /> が使える異なるコンフィギュレーションの個数を超えて動き続けたら（無限ループなので）、拒否する。</p>
                <p>(4) <InlineMath math="M" /> が受理したら拒否、拒否したら受理する。</p>
                <p className="mt-2"><InlineMath math="L = L(D)" /> とおく。<InlineMath math="D" /> は印の範囲だけを使うので、<InlineMath math="L \in \mathrm{SPACE}(s_2)" /> である。<InlineMath math="L \notin \mathrm{SPACE}(s_1)" /> を示す。<InlineMath math="L \in \mathrm{SPACE}(s_1)" /> とすると、空間 <InlineMath math="c \cdot s_1(n)" /> で <InlineMath math="L" /> を判定する機械 <InlineMath math="M" /> がある。<InlineMath math="M" /> の模倣に必要な領域は、<InlineMath math="M" /> の作業テープの記号を、<InlineMath math="D" /> の固定の記号で符号化する分と、<InlineMath math="M" /> の符号と状態を保持する分を合わせて、<InlineMath math="c' \cdot s_1(n)" /> で足りる（<InlineMath math="c'" /> は <InlineMath math="M" /> だけで決まる定数）。<InlineMath math="s_1 = o(s_2)" /> なので、十分大きな <InlineMath math="k" /> を選べば、<InlineMath math="w = \langle M \rangle 1 0^k" /> について <InlineMath math="c' s_1(|w|) < s_2(|w|)" /> が成り立つ。</p>
                <p className="mt-2">この <InlineMath math="w" /> では、<InlineMath math="D" /> の模倣は、印の範囲に収まり、<InlineMath math="M" /> は必ず停止するので、(3) の打ち切りも起きない。<InlineMath math="D" /> は、<InlineMath math="M" /> の答えを反転して出力するので、<InlineMath math="w \in L(D) \iff w \notin L(M)" /> である。これは、<InlineMath math="L(M) = L(D)" /> に矛盾する。よって <InlineMath math="L \notin \mathrm{SPACE}(s_1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明の核心を、表で表したのが、次の図です。行を機械、列を入力の語として、各機械の答えを並べたとき、対角線の値を反転した言語は、どの行とも、少なくとも対角線の位置で異なります。資源の制限があるのは、機械の行だけで、この対角線の言語自体は、少しだけ多い資源で判定できます。</p>

            <Figure label="Figure 4.1-1" caption={<>対角化の図。行は機械 <InlineMath math="M_1, \ldots, M_5" />、列は入力 <InlineMath math="w_1, \ldots, w_5" />、表の 1 は受理、0 は拒否を表す。対角線の値を反転した行 <InlineMath math="D" /> は、各 <InlineMath math="M_i" /> と、<InlineMath math="w_i" /> で異なるので、どの <InlineMath math="M_i" /> とも一致しない。</>}>
                <Fig4_1_1 />
            </Figure>

            <p className="leading-relaxed">空間階層定理から、空間の大きさが少し違うだけで、解ける問題が真に増えることが分かります。</p>

            <ContentBox type="example" title={<span>Example 4.1-2 (<InlineMath math="\mathrm{SPACE}(n)" /> と <InlineMath math="\mathrm{SPACE}(n^2)" />)</span>}>
                <p><InlineMath math="s_1(n) = n" />、<InlineMath math="s_2(n) = n^2" /> とおく。<InlineMath math="n^2" /> は空間構成可能で（Example 3.2-1）、<InlineMath math="n = o(n^2)" /> である。よって Theorem 4.1-1 により、<InlineMath math="\mathrm{SPACE}(n) \subsetneq \mathrm{SPACE}(n^2)" /> である。</p>
                <p className="mt-2">同じ理由で、<InlineMath math="\mathrm{SPACE}(n^k) \subsetneq \mathrm{SPACE}(n^{k+1})" /> がすべての <InlineMath math="k" /> で成り立つ。PSPACE の中には、空間 <InlineMath math="n^k" /> で解けない問題が、すべての <InlineMath math="k" /> について存在するので、PSPACE を、定数 <InlineMath math="k" /> の <InlineMath math="\mathrm{SPACE}(n^k)" /> だけで書くことはできない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">時間階層定理</h2>

            <p className="leading-relaxed">時間の場合も、同じ対角化を行います。しかし、時間の模倣には、余計なコストがかかります。ここで使う機械の模型が多テープであることに注意します。機械 <InlineMath math="M" /> は、いくつものテープをもつ可能性があり、模倣する側の機械は、テープの本数が固定されています。そのため、Theorem 1.1-1 で見たように、時間が 2 乗になります。これが、条件 <InlineMath math="t_1(n)^2 = o(t_2(n))" /> に現れる、2 乗の理由です。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (時間階層定理)">
                <p><InlineMath math="t_2" /> が時間構成可能で、<InlineMath math="t_1(n)^2 = o(t_2(n))" /> ならば、次が成り立つ。</p>
                <BlockMath math="\mathrm{TIME}(t_1) \subsetneq \mathrm{TIME}(t_2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>空間階層定理と同じ形の機械 <InlineMath math="D" />（3 テープとする）を作る。<InlineMath math="D" /> は、入力 <InlineMath math="w = \langle M \rangle 1 0^k" />（長さ <InlineMath math="n" />）に対して、次のように動く。</p>
                <p>(1) <InlineMath math="t_2" /> が時間構成可能なので、第 3 テープに、<InlineMath math="t_2(n)" /> を 2 進法で書く。これを、時計とする。<InlineMath math="D" /> は、自分のステップごとに、時計を 1 減らし、0 になったら拒否する。</p>
                <p>(2) Theorem 1.1-1 の構成を使って、<InlineMath math="M" /> を、同じ言語を判定する 1 テープの機械 <InlineMath math="M'" /> に変える。この変換は、<InlineMath math="M" /> だけで決まる定数時間の作業である。<InlineMath math="M'" /> の符号は、第 2 テープに置く。</p>
                <p>(3) <InlineMath math="M'" /> を、第 1 テープに <InlineMath math="w" /> をのせて模倣する。<InlineMath math="M'" /> の 1 ステップは、第 2 テープの符号を調べることで、<InlineMath math="D" /> の <InlineMath math="O(|\langle M' \rangle|)" /> ステップで模倣できる。<InlineMath math="M'" /> が受理したら拒否、拒否したら受理する。</p>
                <p className="mt-2">時計の減算は、2 進法のカウンタの減算で、連続して行うとき、ならし計算で 1 ステップあたり <InlineMath math="O(1)" /> である。したがって、<InlineMath math="D" /> の時間は、<InlineMath math="O(t_2(n))" /> である。<InlineMath math="L = L(D)" /> とおくと、<InlineMath math="L \in \mathrm{TIME}(t_2)" /> である。</p>
                <p className="mt-2"><InlineMath math="L \in \mathrm{TIME}(t_1)" /> とする。時間 <InlineMath math="c \cdot t_1(n)" /> で <InlineMath math="L" /> を判定する多テープの機械 <InlineMath math="M" /> がある。Theorem 1.1-1 により、<InlineMath math="M'" /> は、時間 <InlineMath math="c' t_1(n)^2" /> で停止する（<InlineMath math="c'" /> は <InlineMath math="M" /> だけで決まる定数）。<InlineMath math="D" /> が <InlineMath math="M'" /> を模倣して停止するまでの時間は、<InlineMath math="O(|\langle M' \rangle|) \cdot c' t_1(n)^2 = c'' t_1(n)^2" /> である。<InlineMath math="t_1^2 = o(t_2)" /> なので、十分大きな <InlineMath math="k" /> を選べば、<InlineMath math="w = \langle M \rangle 1 0^k" /> について <InlineMath math="c'' t_1(|w|)^2 < t_2(|w|)" /> が成り立ち、時計が尽きる前に模倣が終わる。</p>
                <p className="mt-2">この <InlineMath math="w" /> で、<InlineMath math="D" /> は <InlineMath math="M" /> の答えを反転するので、<InlineMath math="w \in L(D) \iff w \notin L(M)" /> である。これは <InlineMath math="L(M) = L(D)" /> に矛盾する。よって <InlineMath math="L \notin \mathrm{TIME}(t_1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">階層定理と、サヴィッチの定理（Example 3.2-3）を組み合わせると、第 3 章で、「真かどうか分からない」とした包含関係のうち、いくつかが、真であると分かります。</p>

            <ContentBox type="corollary" title="Corollary 4.1-1 (クラス間の真の包含)">
                <p>次が成り立つ。</p>
                <BlockMath math="P \subsetneq \mathrm{EXP}, \qquad \mathrm{NL} \subsetneq \mathrm{PSPACE}" />
                <p>特に、<InlineMath math="\mathrm{L} \subsetneq \mathrm{PSPACE}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P \subsetneq \mathrm{EXP}" />: 任意の <InlineMath math="k" /> について <InlineMath math="n^k \le 2^n" />（十分大きな <InlineMath math="n" />）なので、<InlineMath math="P \subseteq \mathrm{TIME}(2^n)" /> である。<InlineMath math="t_1(n) = 2^n" />、<InlineMath math="t_2(n) = 2^{n^2}" /> とおくと、<InlineMath math="t_2" /> は時間構成可能で、<InlineMath math="t_1(n)^2 = 4^n = o(2^{n^2})" /> である。Theorem 4.1-2 により、<InlineMath math="\mathrm{TIME}(2^n) \subsetneq \mathrm{TIME}(2^{n^2}) \subseteq \mathrm{EXP}" /> なので、<InlineMath math="\mathrm{EXP}" /> に属し <InlineMath math="P" /> に属さない言語がある。</p>
                <p className="mt-2"><InlineMath math="\mathrm{NL} \subsetneq \mathrm{PSPACE}" />: Example 3.2-3 により、<InlineMath math="\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)" /> である。<InlineMath math="\log^2 n = o(n)" /> で、<InlineMath math="n" /> は空間構成可能なので、Theorem 4.1-1 により、<InlineMath math="\mathrm{SPACE}(\log^2 n) \subsetneq \mathrm{SPACE}(n) \subseteq \mathrm{PSPACE}" /> である。よって <InlineMath math="\mathrm{NL} \subsetneq \mathrm{PSPACE}" /> で、<InlineMath math="\mathrm{L} \subseteq \mathrm{NL}" /> と合わせて <InlineMath math="\mathrm{L} \subsetneq \mathrm{PSPACE}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もっと小さな時間の差でも、階層は成り立ちます。簡単な場合で、確かめます。</p>

            <ContentBox type="example" title={<span>Example 4.1-3 (<InlineMath math="\mathrm{TIME}(n)" /> と <InlineMath math="\mathrm{TIME}(n^3)" />)</span>}>
                <p><InlineMath math="t_1(n) = n" />、<InlineMath math="t_2(n) = n^3" /> とおく。<InlineMath math="t_1(n)^2 = n^2 = o(n^3)" /> で、<InlineMath math="n^3" /> は時間構成可能（Example 4.1-1）なので、Theorem 4.1-2 により <InlineMath math="\mathrm{TIME}(n) \subsetneq \mathrm{TIME}(n^3)" /> である。</p>
                <p className="mt-2">同じ理由で、<InlineMath math="\mathrm{TIME}(n^k) \subsetneq \mathrm{TIME}(n^{2k+1})" /> がすべての <InlineMath math="k" /> で成り立つ。したがって、クラス P は、<InlineMath math="\mathrm{TIME}(n^k)" /> という、真に大きくなる無限の列の和集合であり、どの <InlineMath math="k" /> でも、P 全体を <InlineMath math="\mathrm{TIME}(n^k)" /> で書くことはできない。</p>
            </ContentBox>

            <p className="leading-relaxed">階層定理の鋭さと、非決定性の場合について、補足しておきます。</p>

            <ContentBox type="remark" title="より鋭い階層定理と、非決定性の階層定理">
                <p>Theorem 4.1-2 の条件 <InlineMath math="t_1^2 = o(t_2)" /> は、模倣のコストを、多テープから 1 テープへの変換で見積もったためのもので、もっと精密に評価すれば、<InlineMath math="t_1(n) \log t_1(n) = o(t_2(n))" /> でも、同じ結論が成り立つことが知られています（ヘニー＝スターンズ、ハートマニス＝スターンズ）。この場合は、<InlineMath math="\mathrm{TIME}(n) \subsetneq \mathrm{TIME}(n \log^2 n)" /> のような、ほとんど差のない時間の間でも、階層が成り立ちます。</p>
                <p className="mt-2">非決定性の時間についても、同様の階層定理が成り立つことが、クック、セイフェラスらによって示されています。ただし、証明は、ここで示した単純な対角化では済みません。非決定性の機械は、答えを反転して出力する、という操作が簡単にはできないからです（受理する経路があることの否定は、すべての経路が拒否することで、非決定性の機械には、すぐに実行できません）。そのため、非決定性の場合には、より工夫した対角化が使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">対角化は、資源の階層を示すには強力ですが、P と NP の問題には、どう使えるのでしょうか。次の節では、P と NP が異なるならば、その間に、NP 完全でも P でもない問題がある、というラドナーの定理を、対角化を使って示します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>時間構成可能な関数と空間構成可能な関数を定める（Definition 4.1-1、Definition 3.2-1）。対角化で、機械の答えを反転した言語を作ると、資源を少し増やしただけの機械でしか判定できない言語が得られる。</li>
                    <li>空間階層定理：<InlineMath math="s_1 = o(s_2)" /> ならば <InlineMath math="\mathrm{SPACE}(s_1) \subsetneq \mathrm{SPACE}(s_2)" />（Theorem 4.1-1）。時間階層定理：<InlineMath math="t_1^2 = o(t_2)" /> ならば <InlineMath math="\mathrm{TIME}(t_1) \subsetneq \mathrm{TIME}(t_2)" />（Theorem 4.1-2）。</li>
                    <li>系として、<InlineMath math="P \subsetneq \mathrm{EXP}" />、<InlineMath math="\mathrm{NL} \subsetneq \mathrm{PSPACE}" />、<InlineMath math="\mathrm{L} \subsetneq \mathrm{PSPACE}" /> が成り立つ（Corollary 4.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
