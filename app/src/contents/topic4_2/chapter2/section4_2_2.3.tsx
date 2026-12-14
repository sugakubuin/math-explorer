import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniformizingMultivaluedFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多価性は、関数が悪いのではなく、定義域が足りないことから生じます。本節では、解析接続で得られる局所的な関数をすべて点として集めた空間を作り、その上で多価関数が一価になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでは、定義域を平面の中に固定して、値が複数あることを受け入れてきました。発想を逆にして、値が1つに定まるように定義域の方を作り替えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">芽の空間</h2>
            <p className="leading-relaxed">同じ点の近くで一致する関数要素は、区別する必要がありません。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (正則関数の芽)">
                <p>点 <InlineMath math="a" /> の近傍で定義された正則関数を、<InlineMath math="a" /> のある近傍で一致するとき同値とする。同値類を <InlineMath math="a" /> における<b>芽（germ）</b>といい、<InlineMath math="[f]_a" /> と書く。<InlineMath math="a" /> の芽全体を <InlineMath math="\mathcal{O}_a" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (芽と収束べき級数)">
                <p>芽 <InlineMath math="[f]_a" /> は <InlineMath math="a" /> でのテイラー級数と1対1に対応する。したがって <InlineMath math="\mathcal{O}_a" /> は、正の収束半径をもつ <InlineMath math="z - a" /> のべき級数の環と同一視できる。<InlineMath math="1" /> における <InlineMath math="\sqrt{z}" /> の芽は2つある。</p>
            </ContentBox>
            <p className="leading-relaxed">芽は、1点のごく近くでの関数の情報だけを取り出したものです。大きさをもつ定義域を忘れることで、比較が簡単になります。</p>

            <p className="leading-relaxed">すべての点の芽を集めて、位相を入れます。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (芽の空間)">
                <p><InlineMath math="\displaystyle \mathcal{O} = \bigsqcup_{a \in \mathbb{C}} \mathcal{O}_a" /> とし、射影を <InlineMath math="p([f]_a) = a" /> とする。領域 <InlineMath math="U" /> と <InlineMath math="f \in \mathcal{O}(U)" /> に対する集合</p>
                <BlockMath math="N(U, f) = \{[f]_z : z \in U\}" />
                <p>を開集合の基とする位相を入れる。これを<b>芽の空間</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (1枚のシート)">
                <p><InlineMath math="U" /> を負の実軸を除いた平面、<InlineMath math="f = \mathrm{Log}" /> とすると、<InlineMath math="N(U, \mathrm{Log})" /> は <InlineMath math="p" /> によって <InlineMath math="U" /> に写る「1枚のシート」である。<InlineMath math="\mathrm{Log} + 2\pi i" /> のシートはこれと交わらない。</p>
            </ContentBox>
            <p className="leading-relaxed">この位相が実際に定まり、よい性質をもつことを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (芽の空間の性質)">
                <p><InlineMath math="N(U,f)" /> の全体は開集合の基をなす。<InlineMath math="\mathcal{O}" /> はハウスドルフ空間で、<InlineMath math="p" /> は局所同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[h]_a \in N(U,f) \cap N(V,g)" /> ならば <InlineMath math="f" /> と <InlineMath math="g" /> は <InlineMath math="a" /> の近傍の円板 <InlineMath math="W" /> で一致し、<InlineMath math="N(W, f) \subset N(U,f) \cap N(V,g)" /> である。よって基をなす。</p>
                <p><InlineMath math="[f]_a \ne [g]_b" /> とする。<InlineMath math="a \ne b" /> なら交わらない近傍をとればよい。<InlineMath math="a = b" /> のときは、両者が定義される円板 <InlineMath math="W" /> をとる。<InlineMath math="N(W,f)" /> と <InlineMath math="N(W,g)" /> が <InlineMath math="[h]_c" /> を共有すれば <InlineMath math="f = g" /> が <InlineMath math="c" /> の近傍で成り立ち、Theorem 1.1-1 より <InlineMath math="W" /> 全体で一致して矛盾する。</p>
                <p><InlineMath math="p" /> は <InlineMath math="N(U,f)" /> を <InlineMath math="U" /> へ全単射に写し、基の開集合を開集合に対応させるので局所同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">位相が入ったことで、芽の空間の中を動くという言い方ができるようになりました。曲線に沿って接続する操作を、この空間の言葉で言い直します。</p>

            <p className="leading-relaxed">解析接続は、この空間の道として表現できます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (接続と持ち上げ)">
                <p><InlineMath math="\gamma" /> に沿った解析接続 <InlineMath math="(f_t)" /> に対し、<InlineMath math="\widetilde{\gamma}(t) = [f_t]_{\gamma(t)}" /> は <InlineMath math="\mathcal{O}" /> の道で <InlineMath math="p \circ \widetilde{\gamma} = \gamma" /> を満たす。逆に、<InlineMath math="\gamma" /> の持ち上げとなる <InlineMath math="\mathcal{O}" /> の道は、<InlineMath math="\gamma" /> に沿った解析接続を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s" /> が <InlineMath math="t" /> に近ければ <InlineMath math="f_s = f_t" /> が <InlineMath math="\gamma(s)" /> の近傍で成り立つので、<InlineMath math="\widetilde{\gamma}(s) = [f_t]_{\gamma(s)}" /> である。これは <InlineMath math="\widetilde{\gamma}(s) \in N(D_t, f_t)" /> を意味し、<InlineMath math="p" /> の局所同相性から連続である。逆に道 <InlineMath math="\widetilde{\gamma}" /> があれば、<InlineMath math="\widetilde{\gamma}(t) = [f_t]_{\gamma(t)}" /> と書ける。連続性より <InlineMath math="s" /> が <InlineMath math="t" /> に近いとき <InlineMath math="\widetilde{\gamma}(s) \in N(D_t, f_t)" /> で、<InlineMath math="f_s = f_t" /> が <InlineMath math="\gamma(s)" /> の近くで成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">空間全体は、あらゆる正則関数の芽を含む非常に大きなものです。1つの関数に対応する部分だけを取り出します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">解析関数の自然な定義域</h2>
            <p className="leading-relaxed">1つの芽から接続で到達できる芽の全体は、道でつながった部分です。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (大域解析関数のリーマン面)">
                <p>芽の空間 <InlineMath math="\mathcal{O}" /> の連結成分 <InlineMath math="X" /> を、その大域解析関数の<b>リーマン面（Riemann surface）</b>という。<InlineMath math="X" /> 上の関数</p>
                <BlockMath math="F([f]_z) = f(z)" />
                <p>を<b>値の関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (対数のリーマン面)">
                <p><InlineMath math="\log z" /> の芽全体からなる成分 <InlineMath math="X" /> では、<InlineMath math="F : X \to \mathbb{C}" /> が全単射である。実際、<InlineMath math="w \in \mathbb{C}" /> に対し、点 <InlineMath math="e^w" /> で値 <InlineMath math="w" /> をとる対数の芽がただ1つ定まる。よって <InlineMath math="X" /> は平面と同じ形で、<InlineMath math="p" /> は指数関数に対応する。</p>
            </ContentBox>
            <p className="leading-relaxed">多価関数は、<InlineMath math="X" /> の上では一価な正則関数になります。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (一価化)">
                <p><InlineMath math="X" /> を Definition 2.3-3 の成分とする。<InlineMath math="p" /> を局所座標と見ると、<InlineMath math="F" /> は <InlineMath math="X" /> 上の一価な正則関数である。すなわち、各シート <InlineMath math="N(U,f)" /> 上で</p>
                <BlockMath math="F \circ (p|_{N(U,f)})^{-1} = f" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> は点（芽）の関数なので一価である。<InlineMath math="z \in U" /> に対し <InlineMath math="(p|_{N(U,f)})^{-1}(z) = [f]_z" /> で、<InlineMath math="F([f]_z) = f(z)" /> である。右辺は正則だから、<InlineMath math="F" /> は局所座標で正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">抽象的な空間ではありますが、各点の近くでは元の平面と同じように計算できます。</p>

            <p className="leading-relaxed">こうして「定義域を取り替える」という方針が実現しました。ただし2つの点が残っています。分枝点自身は <InlineMath math="X" /> に含まれないこと、そして <InlineMath math="X" /> の形が抽象的で見えにくいことです。</p>

            <ContentBox type="remark" title="次章の方針">
                <p>次章では、局所座標をもつ曲面としてリーマン面を公理的に定義します。そして対数や平方根の場合に、シートを貼り合わせた具体的な形を調べ、分枝点を付け加える方法を説明します。この考え方は、1851年のリーマンの学位論文に始まり、1913年にワイルが多様体の言葉で厳密な基礎を与えました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>芽の全体は、射影が局所同相となるハウスドルフ空間をなす（Proposition 2.3-1）。</li>
                    <li>曲線に沿う解析接続は、芽の空間への道の持ち上げである（Theorem 2.3-1）。</li>
                    <li>多価関数は、そのリーマン面上の一価な正則関数になる（Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
