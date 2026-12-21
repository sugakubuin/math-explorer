import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_5_1, Fig3_5_2 } from '../figures/Figures';

export default function HashConstructionsAndHmac() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節までで、ハッシュ関数に求める性質と、出力長の下限を調べました。では、任意の長さの入力を、どうやって固定長のハッシュ値に変換するのでしょうか。実際のハッシュ関数は、固定長の入力だけを扱う小さな部品から、反復によって作られます。この節では、その代表的な 2 つの方法である、マークル・ダンガード構成とスポンジ構成を学びます。</p>

            <p className="leading-relaxed">さらに、ハッシュ関数を鍵つきの MAC に使うときの落とし穴（長さ拡張攻撃）と、それを避ける標準的な方式である HMAC を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マークル・ダンガード構成</h2>

            <p className="leading-relaxed">マークル・ダンガード構成（Merkle–Damgård construction）は、入力を固定長のブロックに区切り、「圧縮関数」を繰り返し適用して、内部の状態を更新していく方法です。MD5、SHA-1、SHA-2 が、この構成にもとづいています。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (マークル・ダンガード構成)">
                <p><InlineMath math="h : \{0,1\}^n \times \{0,1\}^b \to \{0,1\}^n" /> を<b>圧縮関数（compression function）</b>とする。メッセージ <InlineMath math="m" /> に、末尾のパディング（ビット 1、ビット 0 の列、そして <InlineMath math="m" /> の長さを表す部分）を付けて、全体を <InlineMath math="b" /> ビットのブロック <InlineMath math="x_1, \ldots, x_L" /> に区切る。固定の初期値 <InlineMath math="\mathrm{IV} \in \{0,1\}^n" /> から出発して、</p>
                <BlockMath math="c_0 = \mathrm{IV}, \qquad c_i = h(c_{i-1}, x_i) \quad (i = 1, \ldots, L)" />
                <p>と計算し、<InlineMath math="H(m) = c_L" /> とする方式を、<b>マークル・ダンガード構成</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (小さな圧縮関数での計算)">
                <p>説明のために、<InlineMath math="h(c, x) = (5c + x) \bmod 17" /> という、安全でない小さな圧縮関数を使う。ブロックを整数と見て、メッセージ <InlineMath math="3, 9, 4" /> の後ろに、ブロック数を表す長さブロック <InlineMath math="3" /> を付ける。<InlineMath math="\mathrm{IV} = 0" /> から計算すると、</p>
                <BlockMath math="\begin{aligned} c_1 &= h(0, 3) = 3, \\ c_2 &= h(3, 9) = 24 \bmod 17 = 7, \\ c_3 &= h(7, 4) = 39 \bmod 17 = 5, \\ c_4 &= h(5, 3) = 28 \bmod 17 = 11 \end{aligned}" />
                <p>となり、ハッシュ値は <InlineMath math="H(m) = 11" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>Example 3.5-1 のマークル・ダンガード構成。各ブロック（3, 9, 4 と長さブロック 3）を、圧縮関数 <InlineMath math="h" /> に順に通し、状態を <InlineMath math="0 \to 3 \to 7 \to 5 \to 11" /> と更新する。</>}>
                <Fig3_5_1 />
            </Figure>

            <p className="leading-relaxed">長さをパディングに含めることが、この構成の安全性の要です。次の定理が示すとおり、圧縮関数が衝突困難なら、この方法で作ったハッシュ関数も衝突困難になります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (マークル・ダンガード構成の衝突困難性)">
                <p>圧縮関数 <InlineMath math="h" /> が衝突困難ならば、長さをパディングに含めたマークル・ダンガード構成のハッシュ関数 <InlineMath math="H" /> も、衝突困難である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> の衝突 <InlineMath math="m \ne m'" />、<InlineMath math="H(m) = H(m')" /> から、<InlineMath math="h" /> の衝突を作れることを示す。パディング後のブロック列を <InlineMath math="x_1, \ldots, x_L" /> と <InlineMath math="x'_1, \ldots, x'_{L'}" />、途中の状態を <InlineMath math="c_i" /> と <InlineMath math="c'_i" /> とする。</p>
                <p className="mt-2"><b>場合 1：<InlineMath math="m" /> と <InlineMath math="m'" /> の長さが異なる。</b>最後のブロックは、それぞれの長さを含むので、<InlineMath math="x_L \ne x'_{L'}" /> である。最後の圧縮 <InlineMath math="h(c_{L-1}, x_L)" /> と <InlineMath math="h(c'_{L'-1}, x'_{L'})" /> の出力は等しいが、入力は異なる。これは、<InlineMath math="h" /> の衝突である。</p>
                <p className="mt-2"><b>場合 2：長さが等しい。</b>このとき <InlineMath math="L = L'" /> で、ブロック列は、どこかで異なる。<InlineMath math="c_L = c'_L" /> から、後ろ向きに調べる。最後の圧縮の入力 <InlineMath math="(c_{L-1}, x_L)" /> と <InlineMath math="(c'_{L-1}, x'_L)" /> が異なれば、これが衝突である。等しければ <InlineMath math="c_{L-1} = c'_{L-1}" /> かつ <InlineMath math="x_L = x'_L" /> で、1 つ前の圧縮に進んで、同じ議論を繰り返す。</p>
                <p className="mt-2">すべてのブロックが等しいとすると、<InlineMath math="m = m'" /> になってしまうので、どこかのステップで、入力が異なり、出力が等しい箇所がある。そこが <InlineMath math="h" /> の衝突である。いずれの場合も、<InlineMath math="H" /> の衝突から <InlineMath math="h" /> の衝突が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">衝突困難性は引き継がれますが、この構成には、別の弱点があります。ハッシュ値が、そのまま内部状態であるために、メッセージの中身を知らなくても、その続きを計算できてしまうのです。これを、長さ拡張攻撃といいます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (長さ拡張)">
                <p>マークル・ダンガード構成のハッシュ関数 <InlineMath math="H" /> について、メッセージ <InlineMath math="m" /> そのものを知らなくても、<InlineMath math="H(m)" /> と <InlineMath math="m" /> の長さを知っていれば、任意の <InlineMath math="s" /> に対して、<InlineMath math="H(m \| \mathrm{pad}(m) \| s)" /> を計算できる。ここで、<InlineMath math="\mathrm{pad}(m)" /> は <InlineMath math="m" /> のパディングである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(m)" /> は、パディングした <InlineMath math="m \| \mathrm{pad}(m)" /> を処理し終えた状態 <InlineMath math="c_L" /> である。<InlineMath math="m" /> の長さが分かれば、<InlineMath math="\mathrm{pad}(m)" /> も分かる。したがって、拡張したメッセージ <InlineMath math="m \| \mathrm{pad}(m) \| s" /> の処理は、状態 <InlineMath math="c_L = H(m)" /> から出発して、<InlineMath math="s" /> と、全体の長さを含む新しいパディングを、順に <InlineMath math="h" /> に通すだけで、<InlineMath math="m" /> の中身を使わずに完了する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 3.5-2 (長さ拡張攻撃)">
                <p>Example 3.5-1 の関数で、攻撃者が <InlineMath math="H(m) = 11" /> と、<InlineMath math="m" /> が 3 ブロックであることだけを知っているとする。<InlineMath math="m \| \mathrm{pad}(m)" /> は、ブロック列 <InlineMath math="3, 9, 4, 3" /> で、処理後の状態は 11 である。</p>
                <p className="mt-2">攻撃者は、続きのブロック <InlineMath math="s = 6" /> を選ぶ。拡張したメッセージ <InlineMath math="3, 9, 4, 3, 6" /> は 5 ブロックで、新しい長さブロックは 5 である。</p>
                <BlockMath math="\begin{aligned} c_5 &= h(11, 6) = 61 \bmod 17 = 10, \\ c_6 &= h(10, 5) = 55 \bmod 17 = 4 \end{aligned}" />
                <p>よって、<InlineMath math="m" /> の中身を知らずに、<InlineMath math="H(3, 9, 4, 3, 6) = 4" /> が得られた。</p>
            </ContentBox>

            <p className="leading-relaxed">この攻撃は、鍵を前に付けた <InlineMath math="\mathrm{Mac}_k(m) = H(k \| m)" /> という、素朴な MAC を破ります。攻撃者は、タグ <InlineMath math="H(k \| m)" /> と、<InlineMath math="k \| m" /> の長さから、<InlineMath math="m \| \mathrm{pad} \| s" /> の有効なタグを作れるからです。この欠陥を避けるのが、HMAC です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">HMAC とスポンジ構成</h2>

            <ContentBox type="definition" title="Definition 3.5-2 (HMAC)">
                <p><InlineMath math="H" /> をブロック長 <InlineMath math="b" /> のハッシュ関数、<InlineMath math="k" /> を鍵（<InlineMath math="b" /> ビットにパディングしたもの）とする。<InlineMath math="\mathrm{ipad}" /> と <InlineMath math="\mathrm{opad}" /> を、バイト <InlineMath math="\texttt{0x36}" /> と <InlineMath math="\texttt{0x5c}" /> の繰り返しとして、</p>
                <BlockMath math="\mathrm{HMAC}_k(m) = H\bigl((k \oplus \mathrm{opad}) \,\|\, H((k \oplus \mathrm{ipad}) \,\|\, m)\bigr)" />
                <p>を <b>HMAC</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (HMAC-SHA256 の値)">
                <p>鍵が文字列 <InlineMath math="\mathrm{key}" />、メッセージが <InlineMath math="\mathrm{The\ quick\ brown\ fox\ jumps\ over\ the\ lazy\ dog}" /> のとき、HMAC-SHA256 は、16 進で</p>
                <BlockMath math="\texttt{f7bc83f4 30538424 b13298e6 aa6fb143 ef4d59a1 49461759 97479dbc 2d1a3cd8}" />
                <p>となる。内側の <InlineMath math="H" /> の出力が、外側の <InlineMath math="H" /> の入力の一部になるため、外から見える値は、内部状態の続きにならず、長さ拡張ができない。</p>
            </ContentBox>

            <p className="leading-relaxed">HMAC は、鍵を内側と外側の 2 回に分けて使うことで、長さ拡張を封じています。一方、SHA-3 に採用されたスポンジ構成は、最初からこの問題が起きないように、設計されています。</p>

            <ContentBox type="definition" title="Definition 3.5-3 (スポンジ構成)">
                <p><InlineMath math="f" /> を、<InlineMath math="r + c" /> ビットの状態に作用する置換とする。<InlineMath math="r" /> を<b>レート</b>、<InlineMath math="c" /> を<b>キャパシティ</b>という。<b>スポンジ構成（sponge construction）</b>は、状態を <InlineMath math="0^{r+c}" /> から始めて、次の 2 段階で動く。</p>
                <p>(1) 吸収：メッセージを <InlineMath math="r" /> ビットのブロックに区切り、各ブロックを状態の先頭の <InlineMath math="r" /> ビットに XOR して、<InlineMath math="f" /> を適用する。</p>
                <p>(2) 搾り出し：状態の先頭の <InlineMath math="r" /> ビットを出力し、必要なら <InlineMath math="f" /> を適用して、続きを取り出す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-4 (SHA3-256 のパラメータ)">
                <p>SHA3-256 は、<InlineMath math="r + c = 1600" />、<InlineMath math="r = 1088" />、<InlineMath math="c = 512" /> のスポンジ構成である。<InlineMath math="\mathrm{abc}" /> のハッシュ値は、状態の先頭の 256 ビットで、16 進で</p>
                <BlockMath math="\texttt{3a985da7 4fe225b2 045c172d 6bd390bd 855f086e 3e9d525b 46bfe245 11431532}" />
                <p>である。出力される 256 ビットは、レート部分 1088 ビットの、ほんの一部にすぎない。</p>
            </ContentBox>

            <Figure label="Figure 3.5-2" caption={<>スポンジ構成。メッセージのブロックをレート部分に XOR して置換 <InlineMath math="f" /> を適用し（吸収）、状態のレート部分から出力を取り出す（搾り出し）。キャパシティ部分は、外に出力されない。</>}>
                <Fig3_5_2 />
            </Figure>

            <p className="leading-relaxed">スポンジ構成では、ハッシュ値が内部状態の一部分にすぎず、キャパシティ部分は、決して外に出ません。このことが、長さ拡張攻撃を防ぎます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-2 (スポンジ構成と長さ拡張)">
                <p>SHA3-256 のハッシュ値から、内部状態の全体（1600 ビット）は求められず、長さ拡張攻撃の素朴な形は、成り立たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>メッセージの続きを吸収させるには、<InlineMath math="f" /> を適用する前の、1600 ビットの状態全体が必要である。ハッシュ値として出力されるのは、そのうちの 256 ビットだけで、残りの 1344 ビット（キャパシティの 512 ビットを含む）は、出力から分からない。したがって、攻撃者は、この 512 ビットを推測しなければならず、推測が当たる確率は、高々 <InlineMath math="2^{-512}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="実際のハッシュ関数と、構成の使い分け">
                <p>SHA-256 や SHA-512 は、マークル・ダンガード構成で、長さ拡張が可能です。そのため、鍵つきの用途には、HMAC を使うのが標準です。SHA-3 は、スポンジ構成にもとづくので、<InlineMath math="\mathrm{SHA3}(k \| m)" /> のような単純な構成でも、長さ拡張の問題は起きません。</p>
                <p className="mt-2">なお、スポンジ構成の安全性は、衝突困難性を例にすると、キャパシティ <InlineMath math="c" /> を使って、おおむね <InlineMath math="2^{c/2}" /> の計算量に抑えられることが知られています。SHA3-256 では、<InlineMath math="2^{256}" /> で、出力長と整合しています。この評価の証明は、このサイトの範囲を超えるので、ここでは扱いません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ハッシュ関数の、マークル・ダンガード構成とスポンジ構成を学び、HMAC が長さ拡張攻撃を封じる方法であることを見ました。次の章では、公開鍵暗号に進み、鍵を共有していない 2 人が、暗号通信を行う方法を扱います。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マークル・ダンガード構成は、圧縮関数を反復して、任意長の入力を固定長に写す（Definition 3.5-1）。</li>
                    <li>長さをパディングに含めれば、圧縮関数が衝突困難なら、ハッシュ関数も衝突困難である（Theorem 3.5-1）。</li>
                    <li>この構成では、ハッシュ値から続きが計算できる、長さ拡張が可能で、<InlineMath math="H(k \| m)" /> は MAC に使えない（Proposition 3.5-1）。</li>
                    <li>HMAC は、鍵を内側と外側で 2 回使って、長さ拡張を封じる（Definition 3.5-2）。</li>
                    <li>スポンジ構成では、キャパシティ部分が出力されないので、長さ拡張は起きない（Proposition 3.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
