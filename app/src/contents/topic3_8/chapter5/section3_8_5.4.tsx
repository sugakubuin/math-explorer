import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubgroupsOfFreeGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                自由群の部分群はどのような群でしょうか。ベクトル空間の部分空間がまたベクトル空間であるように、自由群の部分群はまた自由群になります。しかし、部分空間の次元が元の次元を超えないのとは対照的に、自由群の部分群の階数は元の階数よりはるかに大きくなりえます。この節では、これらの事実を述べる 2 つの定理を紹介し、具体例で確かめます。定理の完全な証明には被覆空間の理論が必要なので、証明は概略にとどめます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ニールセン＝シュライヤーの定理</h2>

            <p className="leading-relaxed">
                群 <InlineMath math="F" /> の部分集合 <InlineMath math="B" /> について、包含写像から Theorem 5.1-1 で定まる準同型 <InlineMath math="F(B) \to F" /> が同型であるとき、<InlineMath math="B" /> を <InlineMath math="F" /> の自由基底といいます。自由基底をもつ群は自由群と同型です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (ニールセン＝シュライヤーの定理)">
                <p>自由群の任意の部分群は自由群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="F = F(S)" /> は、1 つの頂点に <InlineMath math="S" /> の元ごとに 1 本のループを付けたグラフ <InlineMath math="X" />（<InlineMath math="|S| = 2" /> なら 8 の字形）の基本群と同型である。部分群 <InlineMath math="H" /> に対しては、<InlineMath math="X" /> の被覆グラフ <InlineMath math="\tilde{X}" /> で基本群が <InlineMath math="H" /> と同型になるものがある。その頂点は右剰余類 <InlineMath math="Hg" /> であり、各頂点から <InlineMath math="s \in S" /> の辺が <InlineMath math="Hg" /> から <InlineMath math="Hgs" /> へ出ている。グラフの全域木 <InlineMath math="T" /> を 1 つとると、<InlineMath math="T" /> に含まれない各辺は、<InlineMath math="T" /> を通ってその辺を渡り <InlineMath math="T" /> を通って戻る閉路を定め、これらの閉路がグラフの基本群の自由基底になる。よって <InlineMath math="H" /> は自由群である。被覆空間と基本群の対応は位相幾何学で扱う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の中の全域木の外の辺を数えると、有限指数の部分群の階数が計算できます。全域木 <InlineMath math="T" /> の各頂点 <InlineMath math="Hg" /> について、<InlineMath math="T" /> の中で <InlineMath math="H" /> から <InlineMath math="Hg" /> に至る道を表す語 <InlineMath math="t" /> を代表元に選ぶと、代表元の集合はシュライヤー代表系と呼ばれ、<InlineMath math="T" /> の外の辺は語 <InlineMath math="t\,s\,(\overline{ts})^{-1}" /> に対応します。ここで <InlineMath math="\overline{ts}" /> は <InlineMath math="Hts" /> の代表元です。これらの語のうち空語でないものを、シュライヤー生成元といいます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (シュライヤーの指数公式)">
                <p>階数 <InlineMath math="n" /> の自由群 <InlineMath math="F_n" /> の指数 <InlineMath math="k" /> の部分群 <InlineMath math="H" /> は、階数</p>
                <BlockMath math="1 + k(n - 1)" />
                <p>の自由群である。自由基底として、シュライヤー生成元をとることができる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。Theorem 5.4-1 の証明の被覆グラフ <InlineMath math="\tilde{X}" /> は、頂点が <InlineMath math="k" /> 個で、各頂点から <InlineMath math="n" /> 本の辺が出るので辺は <InlineMath math="kn" /> 本である。<InlineMath math="k" /> 個の頂点をもつ木の辺は <InlineMath math="k - 1" /> 本なので、全域木の外の辺は <InlineMath math="kn - (k - 1) = 1 + k(n - 1)" /> 本であり、これが <InlineMath math="H" /> の自由基底の個数である。全域木の外の辺に対応する閉路は、シュライヤー生成元 <InlineMath math="t\,s\,(\overline{ts})^{-1}" /> を表す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                指数 2 の部分群で、シュライヤー生成元を実際に計算します。
            </p>

            <ContentBox type="example" title="Example 5.4-1 (指数 2 の部分群の自由基底)">
                <p><InlineMath math="F_2 = F(\{a, b\})" /> から <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> への準同型 <InlineMath math="\varepsilon" /> を <InlineMath math="a, b \mapsto 1" /> で定め、<InlineMath math="H = \ker \varepsilon" />（長さが偶数の簡約語全体）とする。<InlineMath math="\varepsilon" /> は全射なので <InlineMath math="[F_2 : H] = 2" /> であり、右剰余類は <InlineMath math="H" /> と <InlineMath math="Ha" /> である。代表元を <InlineMath math="1, a" /> とすると、<InlineMath math="t\,s\,(\overline{ts})^{-1}" /> は次のとおりである。</p>
                <BlockMath math="\begin{aligned} t = 1,\ s = a &: \ a \cdot a^{-1} = 1, \\ t = 1,\ s = b &: \ b\,a^{-1}, \\ t = a,\ s = a &: \ a^2, \\ t = a,\ s = b &: \ ab \end{aligned}" />
                <p>空語を除くと、シュライヤー生成元は <InlineMath math="ba^{-1}" />、<InlineMath math="a^2" />、<InlineMath math="ab" /> の 3 つであり、Theorem 5.4-2 の階数 <InlineMath math="1 + 2(2 - 1) = 3" /> と一致する。したがって <InlineMath math="H \cong F_3" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>

            <p className="leading-relaxed">
                指数公式から、階数 2 の自由群が任意の有限階数の自由群を部分群として含むことがわかります。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 5.4-1 (<InlineMath math="F_2" /> に含まれる自由群)</span>}>
                <p>任意の <InlineMath math="n \geq 2" /> について、<InlineMath math="F_2" /> は <InlineMath math="F_n" /> と同型な部分群を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k = n - 1 \geq 1" /> とし、準同型 <InlineMath math="\varphi : F_2 \to \mathbb{Z}/k\mathbb{Z}" /> を <InlineMath math="a \mapsto 1" />、<InlineMath math="b \mapsto 0" /> で定める（Theorem 5.1-1）。<InlineMath math="\varphi" /> は全射なので、核 <InlineMath math="H" /> の指数は <InlineMath math="k" /> である。Theorem 5.4-2 より <InlineMath math="H" /> は階数 <InlineMath math="1 + k(2 - 1) = k + 1 = n" /> の自由群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限指数の部分群は指数公式により有限生成ですが、無限指数の部分群では状況が大きく異なります。
            </p>

            <ContentBox type="example" title={<span>Example 5.4-2 (<InlineMath math="F_2" /> の交換子群)</span>}>
                <p><InlineMath math="F_2" /> から <InlineMath math="\mathbb{Z}^2" /> への準同型 <InlineMath math="a \mapsto (1, 0)" />、<InlineMath math="b \mapsto (0, 1)" /> は全射で、その核は交換子群 <InlineMath math="[F_2, F_2]" /> である（Example 5.2-1 (2) の議論による）。<InlineMath math="\mathbb{Z}^2" /> は無限群なので、交換子群は無限指数の部分群である。Theorem 5.4-1 より交換子群は自由群であるが、その自由基底は無限集合 <InlineMath math="\{[a^m, b^n] \mid m, n \neq 0\}" />（<InlineMath math="[x, y] = xyx^{-1}y^{-1}" />）にとれることが知られており、有限生成ではない。ここでは主張の紹介にとどめる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上の例は、自由群の部分群が線形代数の直観からかけ離れた振る舞いをすることを示しています。
            </p>

            <ContentBox type="remark" title="ベクトル空間との違いと幾何学的群論">
                <p><InlineMath math="n" /> 次元ベクトル空間の部分空間の次元は <InlineMath math="n" /> 以下ですが、階数 2 の自由群は階数 3、4、… の自由群や、有限生成でない自由群を部分群として含みます。また Example 5.4-1 の <InlineMath math="H" /> は指数 2 の真部分群でありながら、自由基底の個数は <InlineMath math="F_2" /> より多いのです。このように、群を図形（グラフや被覆空間）の対称性として捉え、幾何学的な手法で調べる分野を幾何学的群論といいます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「自由群の部分群」の内容を、次にまとめます。次の第6章では「組成列・可解群・冪零群」を学びます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自由群の部分群は自由群である（ニールセン＝シュライヤーの定理）。</li>
                    <li>階数 <InlineMath math="n" /> の自由群の指数 <InlineMath math="k" /> の部分群は、階数 <InlineMath math="1 + k(n - 1)" /> の自由群であり、シュライヤー生成元が自由基底を与える。</li>
                    <li><InlineMath math="F_2" /> は任意の階数 <InlineMath math="n \geq 2" /> の自由群を含み、交換子群は有限生成でない自由群である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
