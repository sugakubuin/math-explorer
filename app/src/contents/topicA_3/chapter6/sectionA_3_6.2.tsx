import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StarFreeLanguagesAndSchutzenberger() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">正規表現は、和集合、連接、クリーネ閉包の 3 つの演算で、言語を表しました。このうち、クリーネ閉包は、いくらでもくり返す演算で、特別な力をもちます。では、クリーネ閉包を使わずに、補集合を代わりに使うことにすると、どんな言語が表せるのでしょうか。この問いに、統語的モノイドが、見事な答えを与えます。</p>

            <p className="leading-relaxed">この節では、和集合、補集合、連接だけから作られる、星なし言語を定義します。次に、有限モノイドの性質として、周期的な振る舞いをしない、非周期的であることを定義します。そして、言語が星なしであることと、統語的モノイドが非周期的であることが同値になる、シュッツェンベルジェの定理を示します。ここで、片方向（星なしならば非周期的）は完全に証明し、逆向きは、概略を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">星なし言語</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (星なし言語)">
                <p><b>星なし言語（star-free language）</b>の族とは、<InlineMath math="\varnothing" /> と、各文字 <InlineMath math="a \in \Sigma" /> に対する <InlineMath math="\{a\}" /> を含み、和集合、補集合（<InlineMath math="\overline{L} = \Sigma^* \setminus L" />）、連接で閉じている、最小の言語の族のことである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (星なし言語の例)">
                <p><InlineMath math="\Sigma = \{a, b\}" /> とする。補集合 <InlineMath math="\overline{\varnothing} = \Sigma^*" /> は星なしである。したがって、<InlineMath math="ab" /> を部分語にもつ語の言語 <InlineMath math="\Sigma^*\{a\}\{b\}\Sigma^*" /> も星なしである。また、言語 <InlineMath math="(ab)^*" /> は、次の式で、クリーネ閉包を使わずに表せる。</p>
                <BlockMath math="(ab)^* = \overline{\,b\Sigma^* \cup \Sigma^*a \cup \Sigma^*aa\Sigma^* \cup \Sigma^*bb\Sigma^*\,}" />
                <p className="mt-2">右辺の補集合の中身は、<InlineMath math="b" /> で始まる語、<InlineMath math="a" /> で終わる語、<InlineMath math="aa" /> を含む語、<InlineMath math="bb" /> を含む語の和集合で、その補集合は、<InlineMath math="a" /> と <InlineMath math="b" /> が交互に並び、<InlineMath math="a" /> で始まり <InlineMath math="b" /> で終わる語（と空語）、すなわち <InlineMath math="(ab)^*" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非周期的モノイド</h2>

            <p className="leading-relaxed">有限モノイドの元 <InlineMath math="x" /> の冪 <InlineMath math="x, x^2, x^3, \ldots" /> は、有限個の元しかないので、いつか繰り返します。その繰り返しが、1 周期の巡回なのか、いつか 1 つの元に落ち着くのかを、区別します。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (非周期的モノイド)">
                <p>有限モノイド <InlineMath math="M" /> が<b>非周期的（aperiodic）</b>であるとは、ある <InlineMath math="n \ge 0" /> が存在して、すべての <InlineMath math="x \in M" /> に対して</p>
                <BlockMath math="x^n = x^{n+1}" />
                <p>が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (非周期的なモノイドとそうでないモノイド)">
                <p>Example 6.1-2 の 5 元のモノイド <InlineMath math="\{1, a, b, ba, 0\}" /> は、非周期的である。<InlineMath math="a^2 = a" />、<InlineMath math="b^2 = b" />、<InlineMath math="(ba)^2 = 0 = (ba)^3" />、<InlineMath math="0^2 = 0" /> なので、<InlineMath math="n = 2" /> ですべての元が <InlineMath math="x^2 = x^3" /> をみたす。</p>
                <p className="mt-2">一方、Example 6.1-1 の 2 元のモノイド <InlineMath math="\mathbb{Z}/2" /> は、非周期的でない。奇数を表す元 <InlineMath math="x = [a]" /> の冪は、<InlineMath math="x, x^2 = 1, x^3 = x, \ldots" /> と、2 つの元を行き来するので、どの <InlineMath math="n" /> でも <InlineMath math="x^n \neq x^{n+1}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">統語的モノイドが非周期的であることは、言語の言葉では、「十分大きな <InlineMath math="n" /> を決めれば、どの語 <InlineMath math="u" /> でも、<InlineMath math="u^n" /> と <InlineMath math="u^{n+1}" /> が、前後の文脈によらず、区別されない」と言い換えられます。この言い換えを使って、星なし言語を生む 3 つの演算で、非周期性が保たれることを示します。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (非周期的な統語的モノイドをもつ言語の族)">
                <p>言語 <InlineMath math="L" /> の統語的モノイド <InlineMath math="M(L)" /> が非周期的であることは、ある <InlineMath math="n" /> が存在して、すべての語 <InlineMath math="u" /> について <InlineMath math="u^n \sim_L u^{n+1}" /> が成り立つことと同値である。この性質をもつ言語の族は、<InlineMath math="\varnothing" />、<InlineMath math="\{a\}" /> を含み、補集合、和集合、連接で閉じている。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最初の同値は、<InlineMath math="[u]^n = [u^n]" /> による。以下、この性質を (<InlineMath math="*" />) と呼び、<InlineMath math="L" /> に対する <InlineMath math="n" /> を <InlineMath math="n_L" /> と書く。</p>
                <p className="mt-2"><InlineMath math="\varnothing" /> は、すべての語が <InlineMath math="\sim_\varnothing" /> で同値なので、(<InlineMath math="*" />) をみたす。<InlineMath math="\{a\}" /> について、<InlineMath math="u \neq \varepsilon" /> なら <InlineMath math="u^2" /> と <InlineMath math="u^3" /> の長さは 2 以上で、前後にどんな文脈を付けても、長さ 2 以上なので <InlineMath math="\{a\}" /> に属さない。よって <InlineMath math="n = 2" /> で (<InlineMath math="*" />) が成り立つ。</p>
                <p className="mt-2">補集合：<InlineMath math="\sim_{\overline{L}} = \sim_L" /> なので、同じ <InlineMath math="n" /> でよい。和集合：<InlineMath math="n = \max(n_{L_1}, n_{L_2})" /> とする。<InlineMath math="xu^ny" /> と <InlineMath math="xu^{n+1}y" /> は、<InlineMath math="L_1" /> に属するかどうかも、<InlineMath math="L_2" /> に属するかどうかも等しいので、<InlineMath math="L_1 \cup L_2" /> に属するかどうかも等しい。</p>
                <p className="mt-2">連接：<InlineMath math="L = L_1L_2" />、<InlineMath math="n_1 = n_{L_1}" />、<InlineMath math="n_2 = n_{L_2}" /> とし、<InlineMath math="n = n_1 + n_2 + 1" /> とおく。語 <InlineMath math="u" /> と文脈 <InlineMath math="x, y" /> をとる。(<InlineMath math="\Rightarrow" />) <InlineMath math="xu^ny = st" />（<InlineMath math="s \in L_1" />、<InlineMath math="t \in L_2" />）とする。切れ目は、<InlineMath math="n" /> 個の <InlineMath math="u" /> のうち、高々 1 つの内部にある。切れ目より左に完全に入る <InlineMath math="u" /> の個数を <InlineMath math="p" />、右に完全に入る個数を <InlineMath math="q" /> とすると、<InlineMath math="p + q \ge n - 1 = n_1 + n_2" /> なので、<InlineMath math="p \ge n_1" /> か <InlineMath math="q \ge n_2" /> である。<InlineMath math="p \ge n_1" /> なら、<InlineMath math="s = xu^pw" />（<InlineMath math="w" /> は <InlineMath math="u" /> の接頭辞）の形で、<InlineMath math="u^{n_1} \sim_{L_1} u^{n_1+1}" /> により <InlineMath math="s' = xu^{p+1}w \in L_1" /> となり、<InlineMath math="xu^{n+1}y = s't \in L" /> である。<InlineMath math="q \ge n_2" /> なら、右側の <InlineMath math="t" /> で同様に <InlineMath math="u" /> を 1 つ増やす。</p>
                <p className="mt-2">(<InlineMath math="\Leftarrow" />) <InlineMath math="xu^{n+1}y = st" /> とする。左右に完全に入る <InlineMath math="u" /> の個数 <InlineMath math="p, q" /> について、<InlineMath math="p + q \ge n = n_1 + n_2 + 1" /> なので、<InlineMath math="p \ge n_1 + 1" /> か <InlineMath math="q \ge n_2 + 1" /> である。<InlineMath math="p \ge n_1 + 1" /> なら、<InlineMath math="u^{n_1+1} \sim_{L_1} u^{n_1}" /> により、<InlineMath math="s" /> から <InlineMath math="u" /> を 1 つ減らした語も <InlineMath math="L_1" /> に属し、<InlineMath math="xu^ny \in L" /> である。<InlineMath math="q \ge n_2 + 1" /> も同様である。したがって <InlineMath math="u^n \sim_L u^{n+1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シュッツェンベルジェの定理</h2>

            <ContentBox type="theorem" title="Theorem 6.2-1 (シュッツェンベルジェの定理)">
                <p>言語 <InlineMath math="L \subseteq \Sigma^*" /> について、次の 2 つは同値である。</p>
                <p>(1) <InlineMath math="L" /> は星なし言語である。</p>
                <p>(2) <InlineMath math="L" /> は正規言語で、統語的モノイド <InlineMath math="M(L)" /> は非周期的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ⇒ (2): 星なし言語を作る手順に関する帰納法による。<InlineMath math="\varnothing" />、<InlineMath math="\{a\}" /> は、統語的モノイドが有限で（有限言語は正規で、Theorem 6.1-1）、Proposition 6.2-1 により非周期的である。補集合、和集合、連接で作った言語も、Proposition 6.2-1 により、(<InlineMath math="*" />) をみたす。正規言語の閉包性（Theorem 2.4-1）により、これらも正規で、Theorem 6.1-1 により統語的モノイドは有限である。したがって、すべての星なし言語は、(2) をみたす。</p>
                <p className="mt-2">(2) ⇒ (1): ここは、概略だけを述べる。統語的準同型 <InlineMath math="\eta_L : \Sigma^* \to M" /> に対し、各元 <InlineMath math="m \in M" /> について、<InlineMath math="\eta_L^{-1}(m)" /> が星なしであることを示せば、<InlineMath math="\displaystyle L = \bigcup_{m \in \eta_L(L)} \eta_L^{-1}(m)" /> も星なしになる。これを、モノイド <InlineMath math="M" /> の部分モノイドの大きさに関する帰納法で示す。元 <InlineMath math="m" /> を、それを生む文字（最後の文字）ごとに分けて、語を「<InlineMath math="m" /> と同じ構造のより小さな部分への分解」として表す。ここで、元の間の関係（グリーンの関係）と、非周期性から従う「<InlineMath math="st = s" /> ならば、<InlineMath math="s" /> は <InlineMath math="t" /> を何度かけても変わらない」という性質が、くり返しを連接と補集合で置き換えるのに使われる。グリーンの関係を使う、この議論は、この節の範囲を超えるので、これ以上は述べない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の使い道は、「ある言語が星なしでないこと」の証明です。統語的モノイドに、周期的な元があることを示せば十分です。</p>

            <ContentBox type="example" title="Example 6.2-3 ((aa)* は星なしでない)">
                <p><InlineMath math="\Sigma = \{a\}" /> 上の言語 <InlineMath math="L = \{a^{2k} \mid k \ge 0\}" /> を考える。任意の <InlineMath math="n" /> に対し、<InlineMath math="x = y = \varepsilon" /> とすると、<InlineMath math="a^n" /> と <InlineMath math="a^{n+1}" /> は、一方だけが偶数の長さで、<InlineMath math="L" /> に属する。したがって <InlineMath math="a^n \not\sim_L a^{n+1}" /> であり、(<InlineMath math="*" />) をみたす <InlineMath math="n" /> は存在せず、<InlineMath math="M(L) \cong \mathbb{Z}/2" /> は非周期的でない。Theorem 6.2-1 により、<InlineMath math="L" /> は星なしでない。偶奇を数える言語は、連接と補集合では、表せないのである。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 6.2-3 のように、周期的な元の存在は、星なしでないことの簡単な判定になります。ここで、この定理が、判定の手続きとして、どう使えるかをまとめておきます。</p>

            <ContentBox type="remark" title="星なし言語と、決定可能性と論理">
                <p>Theorem 6.2-1 の応用として、与えられた DFA の言語が星なしかどうかは、最小 DFA の遷移モノイドを計算して、非周期的かどうかを調べることで判定できます（Theorem 6.1-2）。モノイドは有限なので、これは有限の計算です。星なし言語は、次の §6.4 の言葉でも、特徴づけられます。語の位置の順序だけを使った、一階論理で書ける言語が、ちょうど星なし言語です（マクノートン・パパートの定理）。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、語が有限でなく無限に続く場合に、オートマトンの理論を広げます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>星なし言語は、<InlineMath math="\varnothing" />、文字から、和集合、補集合、連接で作れる言語である。<InlineMath math="(ab)^*" /> も星なしである。</li>
                    <li>有限モノイドが非周期的であるとは、ある <InlineMath math="n" /> ですべての元が <InlineMath math="x^n = x^{n+1}" /> をみたすことである。</li>
                    <li>シュッツェンベルジェの定理：言語が星なしであることと、統語的モノイドが有限で非周期的であることは同値である。星なしならば非周期的であることは完全に示し、逆は概略を述べた。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
