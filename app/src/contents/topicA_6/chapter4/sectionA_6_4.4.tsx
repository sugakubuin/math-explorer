import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function CyclicEncodingAndDecoding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">巡回符号の符号化は、情報を表す多項式に <InlineMath math="g" /> をかける、という方法でも行えます。しかし、このままでは情報記号が符号語の中にそのままの形で現れず、復号のあとに割り算が必要になります。多項式の割り算（除法の原理）を使うと、情報記号を符号語の末尾にそのまま残す、系統的な符号化ができます。</p>

            <p className="leading-relaxed">この節では、まず、割り算の剰余を使った系統的符号化を述べます。次に、受信語を <InlineMath math="g" /> で割った剰余をシンドロームとして定め、巡回シフトに対するシンドロームの変化が、<InlineMath math="x" /> 倍と剰余だけで書けることを示します。この性質を使うと、1 つの誤りを訂正する復号を、シンドロームを巡回させる簡単な操作だけで行えます（メギット復号）。いずれの計算も、シフトレジスタという簡単な回路で実現できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">系統的符号化</h2>

            <p className="leading-relaxed">情報 <InlineMath math="(m_0, \ldots, m_{k-1})" /> を、多項式 <InlineMath math="m(x) = m_0 + m_1 x + \cdots + m_{k-1} x^{k-1}" /> とします。これを <InlineMath math="x^{n-k}" /> 倍して、符号語の上位の <InlineMath math="k" /> 個の係数の位置に動かし、下位の <InlineMath math="n - k" /> 個の位置を、<InlineMath math="g" /> の倍数になるように調整する、という考え方です。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (系統的符号化)">
                <p>生成多項式 <InlineMath math="g" /> の巡回符号 <InlineMath math="C" /> と、<InlineMath math="\deg m < k" /> の多項式 <InlineMath math="m(x)" /> に対して、次の多項式 <InlineMath math="c(x)" /> は <InlineMath math="C" /> の符号語で、次数が <InlineMath math="n - k" /> 以上の項の係数が、ちょうど <InlineMath math="m" /> の係数になる。</p>
                <BlockMath math="c(x) = x^{n-k} m(x) - \bigl( x^{n-k} m(x) \bmod g(x) \bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^{n-k} m(x) = q g + r" />（<InlineMath math="\deg r < \deg g = n - k" />）とおくと、<InlineMath math="c = x^{n-k} m - r = q g" /> であり、<InlineMath math="\deg c < n" /> なので、Theorem 4.2-1 により符号語である。<InlineMath math="r" /> の次数は <InlineMath math="n - k" /> 未満なので、<InlineMath math="x^{n-k} m" /> の次数 <InlineMath math="n - k" /> 以上の項は、<InlineMath math="r" /> を引いても変わらない。それらの係数は、<InlineMath math="m" /> の係数に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 4.2-3 の符号で、実際に情報 <InlineMath math="1011" /> を符号化してみましょう。</p>

            <ContentBox type="example" title="Example 4.4-1 (系統的符号化)">
                <p><InlineMath math="g = x^3 + x + 1" />、情報 <InlineMath math="1011" />、すなわち <InlineMath math="m = 1 + x^2 + x^3" /> を符号化する。<InlineMath math="x^3 m = x^3 + x^5 + x^6" /> を <InlineMath math="g" /> で割ると、次のようになる。</p>
                <BlockMath math="x^6 + x^5 + x^3 = (x^3 + x^2 + x + 1)\,(x^3 + x + 1) + 1" />
                <p>剰余は <InlineMath math="1" /> である。したがって、符号語は <InlineMath math="c = x^3 m - 1 = 1 + x^3 + x^5 + x^6" />（2 元では符号の反転は不要）で、語 <InlineMath math="1001011" /> である。末尾の 4 記号 <InlineMath math="1011" /> が、情報そのものである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シンドロームの多項式による計算</h2>

            <p className="leading-relaxed">受信語 <InlineMath math="y(x)" /> が符号語であることは、<InlineMath math="g" /> の倍数であること、すなわち <InlineMath math="g" /> で割った剰余が 0 であることです。この剰余を、シンドロームとして使います。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (シンドローム多項式)">
                <p>受信語 <InlineMath math="y(x)" /> に対し、<InlineMath math="y(x)" /> を <InlineMath math="g(x)" /> で割った剰余</p>
                <BlockMath math="s(x) = y(x) \bmod g(x)" />
                <p>を、<b>シンドローム多項式</b>という（次数は <InlineMath math="n - k" /> 未満である）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (シンドロームの計算)">
                <p>受信語 <InlineMath math="y = 1111001" />（<InlineMath math="y(x) = 1 + x + x^2 + x^3 + x^6" />）を <InlineMath math="g = x^3 + x + 1" /> で割る。<InlineMath math="x^6 + x^3 + x^2 + x + 1 = (x^3 + x + 1)(x^3 + x) + 1" /> なので、剰余は <InlineMath math="s(x) = 1" /> である。零でないので、<InlineMath math="y" /> は符号語ではなく、誤りがある。</p>
            </ContentBox>

            <p className="leading-relaxed">この割り算は、次の図のような、シフトレジスタの回路で実現できます。受信語の成分を、高次の項から 1 つずつ回路に入れていくと、すべて入れ終わったときに、レジスタに剰余が残ります。回路は、<InlineMath math="g" /> の係数が 1 の位置に、フィードバックを入れた形をしています。</p>

            <Figure label="Figure 4.4-1" caption={<>生成多項式 <InlineMath math="g = 1 + x + x^3" /> による割り算の回路。受信語の高次の成分から順に入力し、全部入力し終わったあとのレジスタ <InlineMath math="r_0, r_1, r_2" /> が、剰余（シンドローム）である（Example 4.4-2）。</>}>
                <Fig4_4_1 />
            </Figure>

            <p className="leading-relaxed">受信語を巡回シフトしたとき、シンドロームがどう変わるかを調べます。シフトは、<InlineMath math="x" /> 倍に対応するので、シンドロームも <InlineMath math="x" /> 倍して <InlineMath math="g" /> で割った剰余になります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (シフトとシンドローム)">
                <p>受信語 <InlineMath math="y(x)" /> のシンドロームを <InlineMath math="s(x)" /> とし、<InlineMath math="y" /> を 1 回巡回シフトした語 <InlineMath math="y^{(1)}(x)" /> のシンドロームを <InlineMath math="s^{(1)}(x)" /> とすると、次が成り立つ。</p>
                <BlockMath math="s^{(1)}(x) = x\, s(x) \bmod g(x)" />
                <p>また、<InlineMath math="s(x) = 0" /> であることは、<InlineMath math="y" /> が符号語であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>巡回シフトは、<InlineMath math="y^{(1)} = x y - y_{n-1}(x^n - 1)" /> と書ける。<InlineMath math="g \mid x^n - 1" /> なので、<InlineMath math="y^{(1)} \bmod g = (x y) \bmod g" /> である。<InlineMath math="y = u g + s" /> と書くと、<InlineMath math="x y = x u g + x s" /> なので、<InlineMath math="(x y) \bmod g = (x s) \bmod g" /> である。後半は、<InlineMath math="y \in C" /> と <InlineMath math="g \mid y" /> の同値による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質を使うと、符号語に 1 個の誤りが入った場合に、誤りの位置を、1 つのシンドロームだけを見て、決められます。誤りの位置 0 のシンドロームの値を 1 つ覚えておき、シンドロームを巡回させて、その値になったときの回数から位置を知ります。これが、メギット（Meggitt）の復号です。</p>

            <ContentBox type="example" title="Example 4.4-3 (メギット復号)">
                <p>Example 4.4-1 の符号語 <InlineMath math="1001011" /> の位置 4 に誤りが入った受信語 <InlineMath math="y = 1001111" /> を考える。位置 <InlineMath math="i" /> の誤りのシンドロームは <InlineMath math="x^i \bmod g" /> で、<InlineMath math="i = 0, \ldots, 6" /> に対して <InlineMath math="1, x, x^2, x + 1, x^2 + x, x^2 + x + 1, x^2 + 1" /> と、すべて異なる。</p>
                <p className="mt-2"><InlineMath math="y" /> のシンドロームは <InlineMath math="x^4 \bmod g = x^2 + x" /> である。これに、Theorem 4.4-1 の変換を繰り返す。</p>
                <BlockMath math="x^2 + x \ \to\ x^2 + x + 1 \ \to\ x^2 + 1 \ \to\ 1" />
                <p>3 回目のシフトで、シンドロームが、位置 0 の誤りのシンドローム <InlineMath math="1" /> になった。つまり、3 回シフトした語の位置 0 に誤りがある。もとの語では、位置 <InlineMath math="0 - 3 \equiv 4 \pmod 7" /> で、誤りの位置 4 が、シンドロームのシフトだけで見つかった。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="シフトレジスタによる回路実現と CRC 符号">
                <p>巡回符号の符号化とシンドロームの計算は、Figure 4.4-1 のような、シフトレジスタと排他的論理和の回路だけで実現できます。回路の大きさは、<InlineMath math="g" /> の次数に比例し、符号が長くなっても、回路が複雑になりません。この性質が、巡回符号が広く使われる理由です。</p>
                <p>通信やファイル形式で使われる CRC（巡回冗長検査）は、巡回符号を、誤り検出だけに使うものです。メッセージを <InlineMath math="x^{n-k}" /> 倍して <InlineMath math="g" /> で割った剰余を、検査記号として末尾に付け、受信側で剰余が 0 かどうかを調べます。CRC-32 の生成多項式は、次数 32 のものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、巡回符号の符号化とシンドロームの計算が、多項式の割り算と、シフトレジスタで簡単にできることを示しました。次の節では、生成多項式が <InlineMath math="x^n - 1" /> の因子であることを、拡大体の根で調べ、巡回符号を根の集合として特徴づけます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="c = x^{n-k} m - (x^{n-k} m \bmod g)" /> で、情報を末尾に残す系統的符号化ができる（Proposition 4.4-1）。</li>
                    <li>シンドローム多項式は <InlineMath math="s = y \bmod g" /> で、<InlineMath math="s = 0" /> が符号語と同値である（Definition 4.4-1、Theorem 4.4-1）。</li>
                    <li>シフトしたシンドロームは <InlineMath math="x s \bmod g" /> で、メギット復号に使える（Theorem 4.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
