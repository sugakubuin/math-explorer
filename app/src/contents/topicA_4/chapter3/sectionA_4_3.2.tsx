import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function SavitchTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">時間の世界では、非決定性が、計算を本質的に速くするのかどうか（P と NP が等しいかどうか）が、最大の未解決問題でした。空間の世界では、この問いに、きれいな答えがあります。非決定性の機械が使う空間は、決定性の機械が、空間を 2 乗にして模倣できるのです。これが、サヴィッチの定理です。</p>

            <p className="leading-relaxed">証明の鍵は、有向グラフの到達可能性を、分割統治で判定する、再帰的なアルゴリズムです。長さ <InlineMath math="2^i" /> の経路を、長さ <InlineMath math="2^{i-1}" /> の 2 本の経路に分けて、それぞれを再帰的に調べます。時間は大量にかかりますが、同じ領域を使い回せるので、空間は小さく済みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">到達可能性の再帰的判定</h2>

            <p className="leading-relaxed">非決定性の機械の動きは、コンフィギュレーションを頂点とする有向グラフの上の、到達可能性の問題と見ることができます（Theorem 3.1-1 の証明）。このグラフを、きちんと定めます。また、空間 <InlineMath math="s(n)" /> の機械を使うには、その空間の大きさ自体を、少ない領域で計算できる必要があります。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (空間構成可能な関数、コンフィギュレーショングラフ)">
                <p>関数 <InlineMath math="s : \mathbb{N} \to \mathbb{N}" /> が、すべての <InlineMath math="n" /> について <InlineMath math="s(n) \ge \log n" /> をみたし、入力 <InlineMath math="1^n" /> から <InlineMath math="s(n)" /> を 2 進法で書き出す決定性機械が、空間 <InlineMath math="O(s(n))" /> で動くとき、<InlineMath math="s" /> は<b>空間構成可能</b>であるという。</p>
                <p>非決定性機械 <InlineMath math="N" /> と入力 <InlineMath math="w" />（長さ <InlineMath math="n" />）について、空間 <InlineMath math="s(n)" /> 以内のコンフィギュレーションを頂点とし、1 ステップで移り変われるコンフィギュレーションの対に、有向辺をひいたグラフを、<b>コンフィギュレーショングラフ</b> <InlineMath math="G_{N,w}" /> という。初期のコンフィギュレーションを <InlineMath math="c_{\mathrm{start}}" />、受理するコンフィギュレーションを <InlineMath math="c_{\mathrm{acc}}" /> とする（受理の前に作業テープを空にしておき、<InlineMath math="c_{\mathrm{acc}}" /> は 1 つに定まるとする）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (空間構成可能な関数、コンフィギュレーショングラフ)">
                <p><InlineMath math="s(n) = \lceil \log_2 n \rceil" /> は、<InlineMath math="1^n" /> を左から読んで、2 進法のカウンタを 1 ずつ増やせば、<InlineMath math="n" /> を 2 進法で書き出せる。<InlineMath math="n" /> の 2 進法の桁数が <InlineMath math="\lceil \log_2 (n+1) \rceil" /> なので、空間 <InlineMath math="O(\log n)" /> で書き出せて、空間構成可能である。<InlineMath math="s(n) = n^2" /> も、<InlineMath math="n" /> を書き出して、<InlineMath math="n \times n" /> を筆算で計算すれば、空間 <InlineMath math="O(\log n)" /> で書き出せるので、空間構成可能である。</p>
                <p className="mt-2">コンフィギュレーショングラフの例として、Example 3.1-2 の PATH の機械を、頂点が 3 個で辺が <InlineMath math="1 \to 2" />、<InlineMath math="2 \to 3" /> のグラフ（<InlineMath math="s = 1" />、<InlineMath math="t = 3" />）に適用する。コンフィギュレーションを、現在の頂点と歩数の組 <InlineMath math="(v, k)" /> だけで書くと、辺は <InlineMath math="(1, 0) \to (2, 1) \to (3, 2)" /> のように、歩数が 1 ずつ増える向きにのびる。初期のコンフィギュレーションは <InlineMath math="(1, 0)" /> で、頂点が <InlineMath math="t = 3" /> であるコンフィギュレーションをまとめて、受理のコンフィギュレーションとみなす。<InlineMath math="(1, 0)" /> から <InlineMath math="(3, 2)" /> への経路があるので、機械は受理する。</p>
            </ContentBox>

            <p className="leading-relaxed">次の補題が、サヴィッチの定理の心臓部です。頂点数 <InlineMath math="N" /> のグラフで、長さ <InlineMath math="2^i" /> 以下の経路があるかを、中間の頂点を全部試すことで、再帰的に判定します。グラフは、辺があるかどうかを答える手続きとして、与えられているものとします。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (長さが 2^i 以下の経路の判定)">
                <p><InlineMath math="N" /> 頂点の有向グラフが、頂点の 2 つ組に対して、辺があるかどうかを、空間 <InlineMath math="e" /> で答える手続きで与えられているとする。このとき、頂点 <InlineMath math="a, b" /> と整数 <InlineMath math="i \ge 0" /> に対して、<InlineMath math="a" /> から <InlineMath math="b" /> への、長さが <InlineMath math="2^i" /> 以下の経路があるかどうかを、空間 <InlineMath math="O(i \log N + e)" /> で判定できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の手続き <InlineMath math="\mathrm{REACH}(a, b, i)" /> を考える。<InlineMath math="i = 0" /> のとき、<InlineMath math="a = b" /> または <InlineMath math="a \to b" /> が辺ならば真、それ以外は偽とする。<InlineMath math="i \ge 1" /> のとき、すべての頂点 <InlineMath math="m" /> について順に、<InlineMath math="\mathrm{REACH}(a, m, i - 1)" /> と <InlineMath math="\mathrm{REACH}(m, b, i - 1)" /> の両方が真となるものがあれば真、なければ偽とする。</p>
                <p className="mt-2">正しさは <InlineMath math="i" /> についての帰納法で示せる。長さ <InlineMath math="2^i" /> 以下の経路が <InlineMath math="a" /> から <InlineMath math="b" /> にあるとき、その経路の中間付近の頂点 <InlineMath math="m" />（経路を前半と後半に分ける点）をとれば、前半と後半は、それぞれ長さが <InlineMath math="2^{i-1}" /> 以下である。逆に、<InlineMath math="\mathrm{REACH}(a, m, i - 1)" /> と <InlineMath math="\mathrm{REACH}(m, b, i - 1)" /> が真ならば、2 つの経路をつなげて、長さ <InlineMath math="2^i" /> 以下の経路を得る。</p>
                <p className="mt-2">空間を評価する。再帰の深さは <InlineMath math="i" /> である。各階層では、引数 <InlineMath math="a, b" />、現在の <InlineMath math="m" />、および、前半の呼び出しの結果（1 ビット）を保持する。頂点の名前は <InlineMath math="O(\log N)" /> ビットなので、1 階層あたり <InlineMath math="O(\log N)" /> の領域を使う。前半と後半の呼び出しは、順に行い、どちらも同じ領域を再利用する。最も深い階層で辺の有無を調べるのに、空間 <InlineMath math="e" /> を使う。したがって、全体の空間は <InlineMath math="O(i \log N + e)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">6 個の頂点をもつ、単純なグラフで、この再帰の動きをたどります。</p>

            <ContentBox type="example" title="Example 3.2-2 (再帰呼び出しをたどる)">
                <p>頂点 <InlineMath math="1, \ldots, 6" />、辺 <InlineMath math="1 \to 2, 2 \to 3, 3 \to 4, 4 \to 5, 5 \to 6" /> のグラフで、<InlineMath math="\mathrm{REACH}(1, 4, 2)" /> を計算する（長さ <InlineMath math="2^2 = 4" /> 以下の経路があるか）。中間の頂点 <InlineMath math="m" /> を <InlineMath math="1, 2, \ldots" /> の順に試す。</p>
                <p className="mt-2"><InlineMath math="m = 1" /> では、<InlineMath math="\mathrm{REACH}(1, 1, 1)" /> は真（<InlineMath math="a = b" />）で、<InlineMath math="\mathrm{REACH}(1, 4, 1)" /> を調べる。これは、<InlineMath math="m' = 1, \ldots, 6" /> のそれぞれで、<InlineMath math="\mathrm{REACH}(1, m', 0)" /> と <InlineMath math="\mathrm{REACH}(m', 4, 0)" /> がともに真になるものを探す。<InlineMath math="1 \to 4" /> も <InlineMath math="m'" /> 経由の 2 本の辺の経路も、距離が 3 の頂点 4 には届かないので、偽になる。</p>
                <p className="mt-2"><InlineMath math="m = 2" /> では、<InlineMath math="\mathrm{REACH}(1, 2, 1)" /> が、<InlineMath math="m' = 1" />（<InlineMath math="\mathrm{REACH}(1,1,0)" /> と <InlineMath math="\mathrm{REACH}(1,2,0)" /> がともに真）で真になる。<InlineMath math="\mathrm{REACH}(2, 4, 1)" /> が、<InlineMath math="m' = 3" />（<InlineMath math="2 \to 3" /> と <InlineMath math="3 \to 4" /> がともに辺）で真になる。よって <InlineMath math="\mathrm{REACH}(1, 4, 2)" /> は真で、経路 <InlineMath math="1 \to 2 \to 3 \to 4" /> に対応する。再帰の深さは 2 で、各階層に、頂点を 3 つ（<InlineMath math="a, b, m" />）保持するだけで済む。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>Example 3.2-2 の再帰呼び出しの木。<InlineMath math="m = 2" /> の枝で、2 つの子がともに真になり、<InlineMath math="\mathrm{REACH}(1, 4, 2)" /> が真と決まる。<InlineMath math="m = 1" /> の枝は、偽で終わる。</>}>
                <Fig3_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">サヴィッチの定理</h2>

            <p className="leading-relaxed">Lemma 3.2-1 を、コンフィギュレーショングラフに適用すると、サヴィッチの定理が従います。コンフィギュレーションは <InlineMath math="2^{O(s)}" /> 個なので、<InlineMath math="\log N = O(s)" /> であり、<InlineMath math="i = O(s)" /> 回の再帰で、必要な経路の長さをカバーできます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (サヴィッチの定理)">
                <p><InlineMath math="s(n)" /> が空間構成可能ならば、次が成り立つ。</p>
                <BlockMath math="\mathrm{NSPACE}\bigl(s(n)\bigr) \subseteq \mathrm{SPACE}\bigl(s(n)^2\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L \in \mathrm{NSPACE}(s(n))" /> とし、<InlineMath math="L" /> を判定する空間 <InlineMath math="O(s(n))" /> の非決定性機械を <InlineMath math="N" /> とする。入力 <InlineMath math="w" />（長さ <InlineMath math="n" />）に対する、コンフィギュレーショングラフ <InlineMath math="G_{N,w}" /> の頂点数 <InlineMath math="N_0" /> は、Definition 3.1-3 により、ある定数 <InlineMath math="c" /> で <InlineMath math="2^{c s(n)}" /> 以下である。<InlineMath math="N" /> が <InlineMath math="w" /> を受理することは、<InlineMath math="c_{\mathrm{start}}" /> から <InlineMath math="c_{\mathrm{acc}}" /> への経路があることと同値で、必要なら経路は、同じ頂点を 2 度通らず、長さ <InlineMath math="N_0 \le 2^{c s(n)}" /> 以下としてよい。</p>
                <p className="mt-2">決定性機械 <InlineMath math="D" /> を、次のように作る。まず、<InlineMath math="s" /> が空間構成可能であることを使って、<InlineMath math="s(n)" /> を書き出し、<InlineMath math="i = \lceil c s(n) \rceil" /> を求める。次に、Lemma 3.2-1 の手続き <InlineMath math="\mathrm{REACH}(c_{\mathrm{start}}, c_{\mathrm{acc}}, i)" /> を実行する。辺の有無は、2 つのコンフィギュレーションを比べ、<InlineMath math="N" /> の遷移規則で 1 ステップで移れるかを調べれば、空間 <InlineMath math="O(s(n))" /> で判定できる。</p>
                <p className="mt-2">コンフィギュレーションを書くには <InlineMath math="O(s(n))" /> ビット必要なので、頂点の名前の長さは <InlineMath math="O(s(n))" /> である。再帰の深さは <InlineMath math="i = O(s(n))" /> なので、<InlineMath math="D" /> の空間は <InlineMath math="O(s(n) \cdot s(n)) + O(s(n)) = O(s(n)^2)" /> である。よって <InlineMath math="L \in \mathrm{SPACE}(s(n)^2)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">多項式空間では、2 乗しても多項式のままなので、非決定性の効果は、完全に消えます。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (PSPACE = NPSPACE)">
                <BlockMath math="\mathrm{PSPACE} = \mathrm{NPSPACE}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{PSPACE} \subseteq \mathrm{NPSPACE}" /> は、決定性が非決定性の特別な場合であることから従う。逆に、<InlineMath math="L \in \mathrm{NSPACE}(n^k)" /> とする。<InlineMath math="n^k" /> は空間構成可能なので、Theorem 3.2-1 により <InlineMath math="L \in \mathrm{SPACE}(n^{2k})" /> であり、<InlineMath math="L \in \mathrm{PSPACE}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対数空間に対しても、同じ議論が使えます。<InlineMath math="\log n" /> は空間構成可能なので、NL に属する問題が、空間 <InlineMath math="\log^2 n" /> で解けることが分かります。</p>

            <ContentBox type="example" title={<span>Example 3.2-3 (NL は <InlineMath math="\mathrm{SPACE}(\log^2 n)" /> に含まれる)</span>}>
                <p>Theorem 3.2-1 で <InlineMath math="s(n) = \log n" /> とすると、<InlineMath math="\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)" /> が従う。たとえば、PATH <InlineMath math="\in" /> NL なので、PATH は、決定性の機械で空間 <InlineMath math="O(\log^2 n)" /> で解ける。グラフの頂点数を <InlineMath math="n = 1024" /> とすると、頂点の名前は 10 ビット、再帰の深さは <InlineMath math="\lceil \log_2 1024 \rceil = 10" /> で、各階層に <InlineMath math="3 \times 10 = 30" /> ビットを使うので、全体で約 300 ビットの作業領域で足りる。一方、幅優先探索で、到達した頂点を記録する領域は、<InlineMath math="n = 1024" /> ビットである。</p>
            </ContentBox>

            <p className="leading-relaxed">サヴィッチの定理が、時間では成り立ちそうにない、「非決定性の消去」を実現できた理由を、整理しておきます。</p>

            <ContentBox type="remark" title="時間と空間の違い">
                <p>サヴィッチの定理は、「非決定性の機械の計算を、決定性の機械で、空間を 2 乗にして模倣できる」と述べます。時間について、これに相当する主張が成り立つかは、P と NP が等しいかという、最大の未解決問題です。違いは、空間は再利用できるが、時間は再利用できないことにあります。到達可能性を再帰的に調べるとき、「<InlineMath math="m" /> を試す」という手順を、<InlineMath math="N" /> 個の頂点についてくり返しますが、どの試行も、同じ領域を使います。試行ごとの時間は足し算されて、全体で <InlineMath math="N^{O(i)} = 2^{O(s^2)}" /> と指数的になりますが、空間は増えません。</p>
                <p className="mt-2">Theorem 3.2-1 で 2 乗が必要かどうかは、完全には分かっていません。たとえば、NL が L に等しいか（対数空間で、非決定性が助けにならないか）は、未解決です。Theorem 3.2-1 は、NL が <InlineMath math="\mathrm{SPACE}(\log^2 n)" /> に入ることしか言わないからです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、PSPACE の中で最も難しい問題、量化ブール式の真偽判定を調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>空間構成可能な関数と、コンフィギュレーショングラフを定める（Definition 3.2-1）。長さ <InlineMath math="2^i" /> 以下の経路の存在は、再帰的に、空間 <InlineMath math="O(i \log N)" /> で判定できる（Lemma 3.2-1）。</li>
                    <li>サヴィッチの定理：<InlineMath math="\mathrm{NSPACE}(s(n)) \subseteq \mathrm{SPACE}(s(n)^2)" />（Theorem 3.2-1）。</li>
                    <li>特に <InlineMath math="\mathrm{PSPACE} = \mathrm{NPSPACE}" /> で（Corollary 3.2-1）、<InlineMath math="\mathrm{NL} \subseteq \mathrm{SPACE}(\log^2 n)" /> である（Example 3.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
