import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LurothTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§1.4 で、純超越拡大の中間体がまた純超越になるか、という問いを述べました。幾何の言葉では、媒介変数で表せる図形の像は、また媒介変数で表せるか、という問いです。</p>

            <p className="leading-relaxed">1 変数の場合の答えは肯定的で、リューローの定理とよばれます。この節では <InlineMath math="F" /> を任意の体、<InlineMath math="t" /> を <InlineMath math="F" /> 上の不定元とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理関数の次数</h2>

            <p className="leading-relaxed">中間体を調べる準備として、有理関数 1 個が生成する体の指数を計算します。多項式の次数にあたる量を、分子と分母の次数の大きい方で定めると、それが拡大次数になります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (有理関数の次数)">
                <p><InlineMath math="u = g(t)/h(t) \in F(t)" />（<InlineMath math="g, h" /> は互いに素な多項式）が定数でなければ、<InlineMath math="[F(t) : F(u)] = \max(\deg g, \deg h)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> は <InlineMath math="F" /> 上超越的である。<InlineMath math="g(X) - u h(X)" /> は <InlineMath math="t" /> を根にもつ。これは <InlineMath math="F[u][X]" /> で <InlineMath math="u" /> の 1 次式であり、<InlineMath math="g, h" /> が互いに素なので分解しない。ガウスの補題により <InlineMath math="F(u)[X]" /> でも既約である。その次数は <InlineMath math="\max(\deg g, \deg h)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次数が <InlineMath math="1" /> の有理関数は、全体を生成します。ここから有理関数体の自己同型がすべてわかります。</p>

            <ContentBox type="example" title="Example 7.2-1 (有理関数体の自己同型)">
                <p><InlineMath math="F(u) = F(t)" /> となるのは <InlineMath math="\max(\deg g, \deg h) = 1" />、すなわち次の形の場合である。</p>
                <BlockMath math="u = \frac{a t + b}{c t + d}, \quad a d - b c \neq 0" />
                <p className="mt-2">よって <InlineMath math="\mathrm{Aut}(F(t)/F)" /> は 2 次の射影一般線形群 <InlineMath math="\mathrm{PGL}_2(F)" /> と同型である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リューロートの定理</h2>

            <ContentBox type="theorem" title="Theorem 7.2-1 (リューロートの定理)">
                <p><InlineMath math="F \subsetneq E \subset F(t)" /> ならば、<InlineMath math="E = F(u)" /> となる <InlineMath math="u \in F(t)" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E" /> の定数でない元が <InlineMath math="t" /> の関係式を与えるので、<InlineMath math="n = [F(t) : E]" /> は有限である。<InlineMath math="t" /> の <InlineMath math="E" /> 上の最小多項式を <InlineMath math="f(X)" /> とし、分母を払って <InlineMath math="F[t][X]" /> の原始多項式 <InlineMath math="\Phi(t, X) = b_0(t) X^n + \cdots + b_n(t)" /> にする。<InlineMath math="t" /> は超越的なので、ある係数比 <InlineMath math="u = b_i/b_0" /> は定数でない。<InlineMath math="u = g/h" />（既約分数）、<InlineMath math="m = \max(\deg g, \deg h)" /> とする。<InlineMath math="F(u) \subset E" /> なので <InlineMath math="m \geq n" /> である。</p>
                <p className="mt-2"><InlineMath math="g(X) - u h(X) \in E[X]" /> は <InlineMath math="t" /> を根にもつので <InlineMath math="f(X)" /> で割り切れる。ガウスの補題により、<InlineMath math="F[x, X]" /> で次が成り立つ。</p>
                <BlockMath math="g(X) h(x) - h(X) g(x) = \Phi(x, X) \, Q(x, X)" />
                <p className="mt-2">左辺の <InlineMath math="x" /> に関する次数は <InlineMath math="m" /> 以下で、<InlineMath math="\Phi" /> の <InlineMath math="x" /> に関する次数は <InlineMath math="m" /> 以上なので、<InlineMath math="Q" /> は <InlineMath math="X" /> だけの多項式である。<InlineMath math="g(x), h(x)" /> は一次独立だから、<InlineMath math="Q" /> は <InlineMath math="g(X)" /> と <InlineMath math="h(X)" /> の両方を割り、定数である。</p>
                <p className="mt-2">左辺は <InlineMath math="x" /> と <InlineMath math="X" /> の入れ替えで符号が変わるので、2 つの変数に関する次数はどちらも <InlineMath math="m" /> である。よって <InlineMath math="n = m" /> で、<InlineMath math="[F(t) : F(u)] = [F(t) : E]" /> となるから <InlineMath math="E = F(u)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は中間体が 1 つの元で生成されることを述べるだけでなく、生成元を具体的に見つける方法も与えます。</p>

            <ContentBox type="example" title="Example 7.2-2 (対称な中間体)">
                <p><InlineMath math="F(t)" /> の自己同型 <InlineMath math="t \mapsto 1/t" /> の固定体 <InlineMath math="E" /> は、<InlineMath math="u = t + 1/t" /> を含む。<InlineMath math="[F(t) : F(u)] = 2 = [F(t) : E]" /> なので <InlineMath math="E = F(t + 1/t)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">幾何学の言葉では、直線から像が稠密な写像がある曲線は有理曲線である、と述べられます。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (単有理曲線)">
                <p>曲線 <InlineMath math="V" /> の関数体が <InlineMath math="k(t)" /> に埋め込めるならば、<InlineMath math="V" /> は有理曲線である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dim V = 1" /> なので <InlineMath math="k(V) \neq k" /> である。Theorem 7.2-1 により <InlineMath math="k(V)" /> は <InlineMath math="k" /> 上 1 個の超越元で生成される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は中間体についての主張なので、有理関数体に埋め込めない体は対象外です。実際に有理でない曲線があることも、体の言葉で確かめられます。</p>

            <ContentBox type="example" title="Example 7.2-3 (有理でない曲線)">
                <p>標数 <InlineMath math="0" /> の代数閉体上で、<InlineMath math="x^n + y^n = 1" />（<InlineMath math="n \geq 3" />）には定数でない有理関数解がない。あれば分母を払って、どの 2 つも互いに素な多項式で <InlineMath math="a^n + b^n = c^n" /> と書ける。微分した式と合わせて <InlineMath math="a" /> の項を整理すると、次を得る。</p>
                <BlockMath math="a^{n-1} (a' c - a c') = b^{n-1} (b c' - b' c)" />
                <p className="mt-2">よって <InlineMath math="a^{n-1}" /> は <InlineMath math="W = b c' - b' c" /> を割る。<InlineMath math="W = 0" /> なら <InlineMath math="b/c" /> が定数となり、3 つとも定数になる。<InlineMath math="W \neq 0" /> なら <InlineMath math="(n - 1) \deg a \leq \deg b + \deg c - 1" /> である。<InlineMath math="b" />、<InlineMath math="c" /> についても同様で、次数の和を <InlineMath math="S" /> として 3 式を加えると <InlineMath math="(n - 3) S \leq -3" /> となり矛盾する。よってこの曲線は有理曲線でない。</p>
            </ContentBox>

            <p className="leading-relaxed">変数が増えると事情が変わります。高次元で何が起こるかに触れておきます。</p>

            <ContentBox type="remark" title="高次元の有理性問題">
                <p>超越次数 <InlineMath math="2" /> の場合、代数閉体で標数 <InlineMath math="0" /> なら単有理な曲面は有理的です（カステルヌオーヴォの定理）。<InlineMath math="3" /> 次元以上では反例があり、どの多様体が有理的かは今も研究されています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、リューローの定理を証明しました。次の節では、超越拡大の考えを、微分をもつ体に応用します。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="[F(t) : F(g/h)] = \max(\deg g, \deg h)" /> である。</li>
                    <li><InlineMath math="F(t)" /> の自己同型は 1 次分数変換である。</li>
                    <li>リューロートの定理：<InlineMath math="F(t)" /> の中間体は、単項生成の有理関数体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
