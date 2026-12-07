import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TransferHomomorphism() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">部分群 <InlineMath math="H" /> から群全体への準同型を作るのは容易ではありません。ところが逆向き、つまり <InlineMath math="G" /> から <InlineMath math="H" /> のアーベル化への準同型は、いつでも作れます。本節では、この移送写像を使って、正規な補群の存在を示すバーンサイドの定理を証明します。以下、<InlineMath math="H" /> は <InlineMath math="G" /> の指数 <InlineMath math="n" /> が有限な部分群、<InlineMath math="\varphi \colon H \to A" /> はアーベル群への準同型とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">移送写像の構成</h2>
            <p className="leading-relaxed">左剰余類 <InlineMath math="G/H" /> の代表系 <InlineMath math="t_1, \ldots, t_n" /> をとります。<InlineMath math="g \in G" /> は剰余類を並べ替えるので、<InlineMath math="g t_i = t_{\sigma(i)} h_i" />（<InlineMath math="h_i \in H" />）と書けます。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (移送写像)">
                <p>上の記号で、次の写像 <InlineMath math="V \colon G \to A" /> を <InlineMath math="\varphi" /> による<b>移送写像（トランスファー、transfer）</b>という。</p>
                <BlockMath math="V(g) = \prod_{i=1}^{n} \varphi(h_i)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (巡回群の移送)">
                <p><InlineMath math="G = \mathbb{Z}" />（加法で書く）、<InlineMath math="H = n\mathbb{Z}" />、<InlineMath math="\varphi" /> を恒等写像とし、代表系を <InlineMath math="0, 1, \ldots, n-1" /> とする。<InlineMath math="g = 1" /> では、<InlineMath math="i = n-1" /> だけが <InlineMath math="h_i = n" /> で、他は <InlineMath math="0" /> である。よって <InlineMath math="V(1) = n" /> となり、<InlineMath math="V" /> は <InlineMath math="n" /> 倍写像である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義には代表系を使ったので、選び方によらないことを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (移送は準同型)">
                <p><InlineMath math="V" /> は代表系の選び方によらず、群の準同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>別の代表系を <InlineMath math="s_i = t_i k_i" />（<InlineMath math="k_i \in H" />）とする。<InlineMath math="g s_i = t_{\sigma(i)} h_i k_i = s_{\sigma(i)} k_{\sigma(i)}^{-1} h_i k_i" /> である。<InlineMath math="A" /> はアーベル群で、<InlineMath math="\sigma" /> は並べ替えなので、積の中で <InlineMath math="k" /> の因子はすべて打ち消し合う。</p>
                <p>次に <InlineMath math="g' t_i = t_{\tau(i)} h'_i" /> とすると、次が成り立つ。</p>
                <BlockMath math="g g' t_i = g t_{\tau(i)} h'_i = t_{\sigma \tau(i)} h_{\tau(i)} h'_i" />
                <p>よって <InlineMath math="\displaystyle V(gg') = \prod \varphi(h_{\tau(i)}) \varphi(h'_i) = V(g) V(g')" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">計算には、<InlineMath math="g" /> の軌道に合わせて代表系を選ぶと便利です。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (軌道による計算)">
                <p>巡回群 <InlineMath math="\langle g \rangle" /> の <InlineMath math="G/H" /> への作用の軌道の代表を <InlineMath math="x_1 H, \ldots, x_r H" />、軌道の長さを <InlineMath math="n_1, \ldots, n_r" /> とする。このとき <InlineMath math="x_j^{-1} g^{n_j} x_j \in H" /> であり、次が成り立つ。</p>
                <BlockMath math="V(g) = \prod_{j=1}^{r} \varphi \bigl( x_j^{-1} g^{n_j} x_j \bigr), \qquad \sum_{j=1}^{r} n_j = n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代表系として <InlineMath math="g^k x_j" />（<InlineMath math="0 \leq k < n_j" />）をとれる。<InlineMath math="k < n_j - 1" /> では <InlineMath math="g \cdot g^k x_j = g^{k+1} x_j" /> なので <InlineMath math="h = 1" /> である。<InlineMath math="k = n_j - 1" /> では <InlineMath math="g \cdot g^{n_j - 1} x_j = x_j \cdot (x_j^{-1} g^{n_j} x_j)" /> である。軌道の長さの定義より、括弧の中は <InlineMath math="H" /> に属する。積をとれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最も簡単な応用は、中心に含まれる部分群の場合です。</p>

            <ContentBox type="example" title="Example 3.5-2 (中心部分群への移送)">
                <p><InlineMath math="H" /> が <InlineMath math="G" /> の中心に含まれ、<InlineMath math="\varphi" /> が恒等写像ならば、<InlineMath math="x_j^{-1} g^{n_j} x_j" /> は中心の元なので <InlineMath math="g^{n_j}" /> に等しい。よって <InlineMath math="V(g) = g^n" /> である。特に、中心の指数が <InlineMath math="n" /> の群では、<InlineMath math="g \mapsto g^n" /> が準同型になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">バーンサイドの正規 p 補群定理</h2>
            <p className="leading-relaxed">シロー <InlineMath math="p" /> 部分群 <InlineMath math="P" /> に対し、位数が <InlineMath math="p" /> と素な正規部分群 <InlineMath math="K" /> で <InlineMath math="G = KP" /> となるものを、<b>正規 <InlineMath math="p" /> 補群（normal <InlineMath math="p" />-complement）</b>といいます。</p>

            <ContentBox type="lemma" title="Lemma 3.5-2 (共役の制御)">
                <p><InlineMath math="P" /> をアーベルなシロー <InlineMath math="p" /> 部分群とする。<InlineMath math="u, v \in P" /> が <InlineMath math="G" /> で共役ならば、正規化群 <InlineMath math="N_G(P)" /> の元で共役である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="v = x^{-1} u x" /> とする。<InlineMath math="P" /> はアーベルなので、<InlineMath math="P" /> と <InlineMath math="x^{-1} P x" /> はともに <InlineMath math="v" /> の中心化群 <InlineMath math="C_G(v)" /> に含まれ、そのシロー <InlineMath math="p" /> 部分群である。シローの定理より、ある <InlineMath math="y \in C_G(v)" /> で <InlineMath math="y^{-1} (x^{-1} P x) y = P" /> となる。よって <InlineMath math="xy \in N_G(P)" /> であり、<InlineMath math="(xy)^{-1} u (xy) = y^{-1} v y = v" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで主定理が示せます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (バーンサイドの定理)">
                <p>シロー <InlineMath math="p" /> 部分群 <InlineMath math="P" /> が <InlineMath math="N_G(P)" /> の中心に含まれるならば、<InlineMath math="G" /> は正規 <InlineMath math="p" /> 補群をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>仮定より <InlineMath math="P" /> はアーベル群である。恒等写像による移送 <InlineMath math="V \colon G \to P" /> を考え、<InlineMath math="n = [G : P]" /> とする。<InlineMath math="g \in P" /> に Lemma 3.5-1 を使う。<InlineMath math="g^{n_j}" /> と <InlineMath math="x_j^{-1} g^{n_j} x_j" /> はともに <InlineMath math="P" /> の元で共役なので、Lemma 3.5-2 より <InlineMath math="N_G(P)" /> の元で共役である。<InlineMath math="P" /> は <InlineMath math="N_G(P)" /> の中心にあるので、2つは等しい。よって <InlineMath math="V(g) = g^n" /> である。</p>
                <p><InlineMath math="n" /> は <InlineMath math="p" /> と互いに素なので、<InlineMath math="g \mapsto g^n" /> は <InlineMath math="P" /> の全単射である。したがって <InlineMath math="V" /> は全射で、<InlineMath math="K = \mathrm{Ker}\, V" /> は位数 <InlineMath math="|G|/|P|" /> の正規部分群である。位数が互いに素なので <InlineMath math="K \cap P = 1" />、<InlineMath math="G = KP" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の系は、有限群の分類でよく使われます。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (最小素因子の巡回シロー群)">
                <p><InlineMath math="p" /> が <InlineMath math="|G|" /> の最小の素因子で、シロー <InlineMath math="p" /> 部分群 <InlineMath math="P" /> が巡回群ならば、<InlineMath math="G" /> は正規 <InlineMath math="p" /> 補群をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N_G(P)/C_G(P)" /> は <InlineMath math="\mathrm{Aut}(P)" /> の部分群と同型である。<InlineMath math="|P| = p^k" /> とすると <InlineMath math="|\mathrm{Aut}(P)| = p^{k-1}(p-1)" /> である。<InlineMath math="P \subset C_G(P)" /> なので、この商の位数は <InlineMath math="p" /> と素で、<InlineMath math="p - 1" /> を割る。<InlineMath math="|G|" /> の素因子は <InlineMath math="p" /> 以上なので、商の位数は <InlineMath math="1" /> である。よって <InlineMath math="P" /> は <InlineMath math="N_G(P)" /> の中心に含まれ、Theorem 3.5-2 が使える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">位数の情報だけから、群が単純でないことがわかります。</p>

            <ContentBox type="example" title="Example 3.5-3 (位数30の群)">
                <p>位数 <InlineMath math="30" /> の群では、シロー <InlineMath math="2" /> 部分群は位数 <InlineMath math="2" /> の巡回群で、<InlineMath math="2" /> は最小の素因子である。よって位数 <InlineMath math="15" /> の正規部分群がある。位数 <InlineMath math="15" /> の群は巡回群なので、位数 <InlineMath math="30" /> の群は <InlineMath math="\mathbb{Z}/15\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> の半直積である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="類体論との関係">
                <p>移送写像は、シューアが群の拡大の研究で導入しました。代数的整数論では、拡大体に移るときのイデアル類の振る舞いが、ガロア群の移送で記述されます。バーンサイドの定理の考え方を発展させたものが、有限単純群の理論で使われる融合の理論です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>移送写像は、<InlineMath math="G" /> から部分群のアーベルな像への準同型である。</li>
                    <li>移送は、<InlineMath math="g" /> の軌道ごとのべきの積として計算できる。</li>
                    <li>シロー部分群が正規化群の中心にあれば、正規 <InlineMath math="p" /> 補群がある。</li>
                    <li>最小素因子のシロー部分群が巡回群ならば、正規 <InlineMath math="p" /> 補群がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
