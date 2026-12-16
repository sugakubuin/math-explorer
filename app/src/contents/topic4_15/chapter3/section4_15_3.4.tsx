import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4154 } from '../figures/Figures';

export default function Content4_15_3_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">部分群 <InlineMath math="H" /> の表現を誘導してから、別の部分群 <InlineMath math="K" /> に制限すると、何が得られるでしょうか。この問いに答えるのがマッキーの定理です。答えは、<InlineMath math="H" /> と <InlineMath math="K" /> の両方を使った剰余類、二重剰余類ごとの部分に分かれます。この定理から、誘導表現が既約になる条件が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二重剰余類</h2>

            <p className="leading-relaxed">片側の剰余類は、部分群の元を片方から掛けた集合でした。両側から掛けた集合を考えます。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (二重剰余類)">
                <p><InlineMath math="H, K" /> を <InlineMath math="G" /> の部分群、<InlineMath math="x \in G" /> とする。集合</p>
                <BlockMath math="K x H = \{ k x h \mid k \in K, \, h \in H \}" />
                <p className="mt-2">を<b>二重剰余類</b>（double coset）という。二重剰余類の全体を <InlineMath math="K \backslash G / H" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (3次対称群の二重剰余類)">
                <p><InlineMath math="H = K = \langle (1\,2) \rangle \subset S_3" /> とする。<InlineMath math="H e H = H" /> は2個の元からなり、残りの4個の元は <InlineMath math="H (1\,3) H" /> にまとまる。片側の剰余類と違い、二重剰余類の大きさは一定でない。</p>
            </ContentBox>

            <p className="leading-relaxed">大きさがばらつく理由は、次の命題で説明できます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (二重剰余類の分割と大きさ)">
                <p>(1) 二重剰余類は <InlineMath math="G" /> を分割する。</p>
                <p className="mt-2">(2) <InlineMath math="K x H" /> の元の個数は次の通りである。</p>
                <BlockMath math="|K x H| = \frac{|K| \, |H|}{|K \cap x H x^{-1}|}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K \times H" /> を <InlineMath math="G" /> に <InlineMath math="(k, h) \cdot g = k g h^{-1}" /> で作用させると、軌道が二重剰余類である。よって分割になる。<InlineMath math="x" /> の固定部分群は、<InlineMath math="k x h^{-1} = x" /> を満たす組、すなわち <InlineMath math="h = x^{-1} k x" /> で <InlineMath math="k \in K \cap x H x^{-1}" /> の組だから、軌道・固定部分群定理（3-8 群論II の Theorem 1.4-1）から (2) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>3次対称群の二重剰余類への分割。大きさは2と4で、一定でない。</>}>
                <Fig4154 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マッキーの分解公式と既約性の判定</h2>

            <p className="leading-relaxed"><InlineMath math="x H x^{-1}" /> の表現を作るために、記号を用意します。<InlineMath math="H" /> の表現 <InlineMath math="W" /> と <InlineMath math="x \in G" /> に対し、<InlineMath math="y \in x H x^{-1}" /> を <InlineMath math="x^{-1} y x" /> の作用で働かせた表現を <InlineMath math="W^x" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (マッキーの分解定理)">
                <p><InlineMath math="H, K" /> を部分群、<InlineMath math="W" /> を <InlineMath math="H" /> の表現とする。<InlineMath math="K \backslash G / H" /> の代表を <InlineMath math="x" /> とし、<InlineMath math="H_x = K \cap x H x^{-1}" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\mathrm{Res}_K \, \mathrm{Ind}^G_H W \cong \bigoplus_{x} \mathrm{Ind}^K_{H_x} \mathrm{Res}_{H_x} W^x" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Ind}\, W" /> は、剰余類 <InlineMath math="gH" /> ごとの部分空間 <InlineMath math="g f_W" /> の直和である。<InlineMath math="k \in K" /> は <InlineMath math="g f_W" /> を <InlineMath math="kg f_W" /> に移す。<InlineMath math="K" /> の軌道は二重剰余類 <InlineMath math="K x H" /> に対応するので、軌道ごとの和 <InlineMath math="V_x" /> が <InlineMath math="K" /> の表現になり、全体はその直和である。</p>
                <p className="mt-2">剰余類 <InlineMath math="xH" /> を固定する <InlineMath math="K" /> の元の群は <InlineMath math="H_x" /> である。<InlineMath math="y \in H_x" /> に対し <InlineMath math="y x = x (x^{-1} y x)" /> だから、<InlineMath math="y (x f_w) = x f_{(x^{-1} y x) w}" /> となる。よって部分空間 <InlineMath math="x f_W" /> は <InlineMath math="\mathrm{Res}_{H_x} W^x" /> と同型である。</p>
                <p className="mt-2">普遍性により <InlineMath math="\mathrm{Ind}^K_{H_x} W^x \to V_x" /> が得られ、像は軌道のすべての部分空間を含むので全射である。次元は両辺とも <InlineMath math="[K : H_x] \dim W" /> だから同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の右辺では、部分群の共役 <InlineMath math="x H x^{-1}" /> と <InlineMath math="K" /> の交わりの上で表現を考え、そこから <InlineMath math="K" /> に誘導しています。二重剰余類が1つだけの場合は、和の記号がなくなり、制限と誘導の順序を入れ替える簡単な式になります。これを確かめます。</p>

            <ContentBox type="example" title="Example 3.4-2 (分解の確認)">
                <p><InlineMath math="H = C_3" />、<InlineMath math="K = \langle (1\,2) \rangle" /> とすると、<InlineMath math="S_3 = K H" /> だから二重剰余類は1つで、<InlineMath math="H_x = K \cap C_3" /> は自明である。よって <InlineMath math="\mathrm{Res}_K \mathrm{Ind}\, W" /> は、<InlineMath math="K" /> の正則表現である。2次の表現 <InlineMath math="W" /> の制限が、自明表現と符号表現の直和であることと合っている。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="K = H" /> の場合に、この分解と相互律を組み合わせると、既約性の判定法が得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (マッキーの既約性判定法)">
                <p><InlineMath math="W" /> を <InlineMath math="H" /> の表現とする。<InlineMath math="\mathrm{Ind}^G_H W" /> が既約であることは、次の2条件と同値である。</p>
                <p className="mt-2">(1) <InlineMath math="W" /> は既約である。</p>
                <p className="mt-2">(2) <InlineMath math="x \notin H" /> に対して、<InlineMath math="H_x = H \cap x H x^{-1}" /> の表現 <InlineMath math="W^x" /> と <InlineMath math="\mathrm{Res}\, W" /> に共通の既約成分がない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi" /> を <InlineMath math="\mathrm{Ind}\, W" /> の指標、<InlineMath math="\psi" /> を <InlineMath math="W" /> の指標とする。相互律とマッキーの定理により</p>
                <BlockMath math="\begin{aligned} \langle \chi, \chi \rangle &= \langle \mathrm{Res}_H \chi, \psi \rangle_H \\ &= \sum_{x} \langle \mathrm{Res}\, \psi^x, \mathrm{Res}\, \psi \rangle_{H_x} \end{aligned}" />
                <p className="mt-2">となる。ただし和は <InlineMath math="H \backslash G / H" /> の代表にわたる。<InlineMath math="x = e" /> の項は <InlineMath math="\langle \psi, \psi \rangle \geq 1" /> で、他の項は非負の整数である。<InlineMath math="\langle \chi, \chi \rangle = 1" /> となるのは、<InlineMath math="\langle \psi, \psi \rangle = 1" /> で、他の項がすべて <InlineMath math="0" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定法の条件 (2) は、二重剰余類の代表ごとに確かめる必要があります。部分群が正規であれば、条件はずっと簡単になります。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (正規部分群の場合)">
                <p><InlineMath math="H" /> が正規部分群ならば、<InlineMath math="\mathrm{Ind}\, W" /> が既約であることは、<InlineMath math="W" /> が既約で、すべての <InlineMath math="x \notin H" /> に対して <InlineMath math="W^x \not\cong W" /> であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規ならば <InlineMath math="H_x = H" /> であり、<InlineMath math="W^x" /> は <InlineMath math="W" /> と同じ次数の表現である。既約な <InlineMath math="W" /> に対して、共通の成分がないことは <InlineMath math="W^x \not\cong W" /> と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正規部分群の場合には、部分群の指標に外側の元を作用させて、すべて異なる指標に移るかどうかを調べればよいわけです。この判定法で、既約表現を実際に作ってみます。</p>

            <ContentBox type="example" title="Example 3.4-3 (アフィン群の既約表現)">
                <p><InlineMath math="p" /> を素数とし、<InlineMath math="G" /> を <InlineMath math="\mathbb{F}_p" /> の変換 <InlineMath math="t \mapsto at + b" />（<InlineMath math="a \neq 0" />）の群、<InlineMath math="H" /> を平行移動の部分群とする。非自明な指標 <InlineMath math="\lambda(b) = e^{2\pi i b/p}" /> は、<InlineMath math="a \neq 1" /> の共役で <InlineMath math="b \mapsto \lambda(a b)" /> に移り、もとと異なる。よって <InlineMath math="\mathrm{Ind}\, \lambda" /> は次数 <InlineMath math="p - 1" /> の既約表現である。1 次の表現が <InlineMath math="p - 1" /> 個あるので</p>
                <BlockMath math="(p - 1) \cdot 1 + (p - 1)^2 = p (p - 1) = |G|" />
                <p className="mt-2">となり、これで全部である。</p>
            </ContentBox>

            <p className="leading-relaxed">誘導表現を使うと、次数の大きい既約表現も、小さい部分群の指標から作れます。</p>

            <ContentBox type="remark" title="マッキーの機械">
                <p>可換な正規部分群をもつ半直積では、正規部分群の指標の軌道と固定部分群から、すべての既約表現が誘導表現として構成できます。この方法はマッキーの小群の方法と呼ばれ、ポアンカレ群のユニタリ表現の分類（素粒子の分類）でも使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">二重剰余類は、群の作用の軌道を数える場面でもよく現れます。2つの置換表現の間の絡作用素の次元は、二重剰余類の個数に等しく、これはマッキーの定理と相互律から導かれます。表現の問題が、群の中の集合の数え上げに変わる例です。たとえば <InlineMath math="H = K" /> の自明表現の誘導では、二重剰余類が2つであることと、置換表現が自明表現と1つの既約表現の和であることが同値です。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二重剰余類は群を分割し、大きさは交わりの部分群で決まる。</li>
                    <li>誘導してから制限した表現は、二重剰余類ごとの誘導表現の直和である（Theorem 3.4-1）。</li>
                    <li>誘導表現が既約である条件は、共役で移した表現との共通成分がないことである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
