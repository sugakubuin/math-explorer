import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FastExponentiation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                RSA 暗号では <InlineMath math="M^e \bmod n" /> や <InlineMath math="C^d \bmod n" /> を計算しますが、指数 <InlineMath math="d" /> は数百桁にもなります。<InlineMath math="C" /> を <InlineMath math="d" /> 回掛けていたのでは、宇宙の年齢をかけても終わりません。本節では、指数の2進表示を使って、桁数に比例する回数の掛け算でべき乗の余りを求める反復二乗法を学びます。最後に、この高速計算を使った素数判定法を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反復二乗法</h2>

            <p>
                <InlineMath math="a^{16}" /> を求めるのに、<InlineMath math="a" /> を <InlineMath math="15" /> 回掛ける必要はありません。<InlineMath math="a^2" />、<InlineMath math="a^4 = (a^2)^2" />、<InlineMath math="a^8 = (a^4)^2" />、<InlineMath math="a^{16} = (a^8)^2" /> と二乗をくり返せば、<InlineMath math="4" /> 回の掛け算で済みます。指数が <InlineMath math="2" /> のべきでないときは、2進表示を使ってこれを組み合わせます。
            </p>

            <ContentBox type="definition" title="Definition 5.4-1 (反復二乗法)">
                <p>正の整数 <InlineMath math="n" /> を2進法で <InlineMath math="\displaystyle n = \sum_{i=0}^{L} b_i 2^i" />（<InlineMath math="b_i \in \{0, 1\}" />、<InlineMath math="b_L = 1" />）と表す。<InlineMath math="a^n \bmod m" /> を、次の手順で計算する方法を<b>反復二乗法（repeated squaring）</b>という。<b>繰り返し二乗法</b>、<b>バイナリ法（binary method）</b>、<b>square-and-multiply 法</b>とも呼ぶ。</p>
                <p className="mt-2">(1) <InlineMath math="c_0 = a \bmod m" /> とし、<InlineMath math="i = 1, \ldots, L" /> について <InlineMath math="c_i = c_{i-1}^2 \bmod m" /> を順に求める。すると <InlineMath math="c_i \equiv a^{2^i} \pmod{m}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="b_i = 1" /> である <InlineMath math="i" /> についての <InlineMath math="c_i" /> をすべて掛け合わせ、<InlineMath math="m" /> で割った余りを求める。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.4-1 (<InlineMath math="3^{19} \bmod 7" /> の計算)</span>}>
                <p><InlineMath math="19 = 16 + 2 + 1 = 10011_{(2)}" /> である。<InlineMath math="7" /> を法として二乗をくり返すと</p>
                <BlockMath math="\begin{aligned} c_0 &= 3, \quad c_1 = 9 \equiv 2, \quad c_2 = 4, \\ c_3 &= 16 \equiv 2, \quad c_4 = 4 \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="b_4 = b_1 = b_0 = 1" /> なので</p>
                <BlockMath math="3^{19} = 3^{16} \cdot 3^2 \cdot 3^1 \equiv c_4 \cdot c_1 \cdot c_0 = 4 \times 2 \times 3 = 24 \equiv 3 \pmod{7}" />
                <p className="mt-2">である。フェルマーの小定理で検算すると、<InlineMath math="19 = 6 \times 3 + 1" /> より <InlineMath math="3^{19} \equiv 3^1 = 3" /> であり、一致する。掛け算は二乗 <InlineMath math="4" /> 回と掛け合わせ <InlineMath math="2" /> 回の計 <InlineMath math="6" /> 回で、単純に掛けた場合の <InlineMath math="18" /> 回より少ない。</p>

            </ContentBox>

            <p>
                この方法で必要な掛け算の回数を、一般に評価します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (反復二乗法の計算量)">
                <p>正の整数 <InlineMath math="n" /> について、反復二乗法で <InlineMath math="a^n \bmod m" /> を計算するのに必要な掛け算（とその余りの計算）の回数は</p>
                <BlockMath math="2\lfloor \log_2 n \rfloor" />
                <p className="mt-2">以下である。ここで <InlineMath math="\lfloor x \rfloor" /> は <InlineMath math="x" /> 以下の最大の整数を表す。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 5.4-1 の <InlineMath math="L" /> について <InlineMath math="2^L \leq n < 2^{L+1}" /> なので、<InlineMath math="L \leq \log_2 n < L + 1" />、すなわち <InlineMath math="L = \lfloor \log_2 n \rfloor" /> である。</p>
                <p className="mt-2">手順 (1) の二乗は <InlineMath math="c_1, \ldots, c_L" /> を求める <InlineMath math="L" /> 回である。手順 (2) では、<InlineMath math="b_i = 1" /> となる <InlineMath math="i" /> の個数を <InlineMath math="w" /> とすると <InlineMath math="w - 1" /> 回の掛け算を行う。<InlineMath math="w \leq L + 1" /> なので <InlineMath math="w - 1 \leq L" /> である。合計は <InlineMath math="L + (w - 1) \leq 2L = 2\lfloor \log_2 n \rfloor" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この評価がどれほど劇的な改善なのかを、数値で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.4-2 (掛け算の回数の比較)">
                <p><InlineMath math="n = 1000" /> のとき <InlineMath math="2^9 = 512 \leq 1000 < 1024 = 2^{10}" /> なので <InlineMath math="\lfloor \log_2 1000 \rfloor = 9" /> であり、掛け算は <InlineMath math="18" /> 回以下で済む。<InlineMath math="a" /> を単純に掛けていく方法では <InlineMath math="999" /> 回必要である。指数が <InlineMath math="600" /> 桁の数なら、<InlineMath math="\log_2 10^{600} \approx 1993" /> なので、反復二乗法では約 <InlineMath math="4000" /> 回以下で済むのに対し、単純な方法では <InlineMath math="10^{600}" /> 回程度必要になる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>

            <p>
                反復二乗法を使って、Example 5.3-1 の RSA 暗号の復号を実際に計算してみます。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (RSA の復号計算)">
                <p><InlineMath math="48^{103} \bmod 143" /> を計算する。<InlineMath math="103 = 64 + 32 + 4 + 2 + 1 = 1100111_{(2)}" /> である。<InlineMath math="143" /> を法として二乗をくり返す。</p>
                <BlockMath math="\begin{aligned} 48^2 &= 2304 \equiv 16, \\ 48^4 &\equiv 16^2 = 256 \equiv 113, \\ 48^8 &\equiv 113^2 = 12769 \equiv 42, \\ 48^{16} &\equiv 42^2 = 1764 \equiv 48, \\ 48^{32} &\equiv 48^2 \equiv 16, \\ 48^{64} &\equiv 16^2 \equiv 113 \end{aligned}" />
                <p className="mt-2">よって</p>
                <BlockMath math="\begin{aligned} 48^{103} &= 48^{64} \cdot 48^{32} \cdot 48^4 \cdot 48^2 \cdot 48^1 \\ &\equiv 113 \times 16 \times 113 \times 16 \times 48 \pmod{143} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="113 \times 16 = 1808 \equiv 92" />、<InlineMath math="92^2 = 8464 \equiv 27" />、<InlineMath math="27 \times 48 = 1296 \equiv 9" /> なので、<InlineMath math="48^{103} \equiv 9 \pmod{143}" /> であり、平文 <InlineMath math="9" /> が復元される。</p>

            </ContentBox>

            <p>
                べき乗が高速に計算できると、フェルマーの小定理を素数判定に使えるようになります。フェルマーの小定理の対偶をとると、次の判定法が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (フェルマーテスト)">
                <p><InlineMath math="n \geq 2" /> を整数とする。<InlineMath math="n \nmid a" /> かつ</p>
                <BlockMath math="a^{n-1} \not\equiv 1 \pmod{n}" />
                <p className="mt-2">となる整数 <InlineMath math="a" /> が存在すれば、<InlineMath math="n" /> は合成数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> が素数であると仮定する。<InlineMath math="n \nmid a" /> なので、フェルマーの小定理（Theorem 5.1-1）より <InlineMath math="a^{n-1} \equiv 1 \pmod{n}" /> となり、仮定に反する。よって <InlineMath math="n" /> は合成数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この判定法を使うと、約数を一つも見つけずに合成数であることを証明できます。
            </p>

            <ContentBox type="example" title={<span>Example 5.4-4 (<InlineMath math="91" /> のフェルマーテスト)</span>}>
                <p><InlineMath math="n = 91" />、<InlineMath math="a = 2" /> として <InlineMath math="2^{90} \bmod 91" /> を調べる。<InlineMath math="91 = 7 \times 13" /> だが、この分解を知らないものとして、計算の確認にだけ使う。<InlineMath math="7" /> を法とすると <InlineMath math="2^3 = 8 \equiv 1" /> なので <InlineMath math="2^{90} = (2^3)^{30} \equiv 1" /> である。<InlineMath math="13" /> を法とすると <InlineMath math="2^6 = 64 \equiv -1" /> で、<InlineMath math="2^{12} \equiv 1" /> なので <InlineMath math="2^{90} = (2^{12})^7 \cdot 2^6 \equiv -1" /> である。もし <InlineMath math="2^{90} \equiv 1 \pmod{91}" /> なら <InlineMath math="13" /> を法としても <InlineMath math="1" /> と合同になるはずなので、<InlineMath math="2^{90} \not\equiv 1 \pmod{91}" /> である。Proposition 5.4-1 より <InlineMath math="91" /> は合成数である。実際の判定では、<InlineMath math="2^{90} \bmod 91" /> を反復二乗法で直接計算すれば（結果は <InlineMath math="64" />）、分解を知らなくても同じ結論が得られる。</p>

            </ContentBox>

            <p>
                フェルマーテストは便利ですが、完全ではありません。
            </p>

            <ContentBox type="remark" title="フェルマーテストとカーマイケル数">
                <p>フェルマーテストで <InlineMath math="a^{n-1} \equiv 1" /> となっても、<InlineMath math="n" /> が素数とは限りません。例えば <InlineMath math="n = 341 = 11 \times 31" /> は <InlineMath math="2^{340} \equiv 1 \pmod{341}" /> をみたします。さらに悪いことに、<InlineMath math="561 = 3 \times 11 \times 17" /> は <InlineMath math="561" /> と互いに素なすべての <InlineMath math="a" /> について <InlineMath math="a^{560} \equiv 1 \pmod{561}" /> をみたします。このような合成数をカーマイケル数といい、無限に存在することが1994年に証明されました。この弱点を補うのが、Lemma 5.2-1（<InlineMath math="x^2 \equiv 1" /> の解は <InlineMath math="\pm 1" /> だけ）も同時に確かめるミラー＝ラビン判定法で、RSA 暗号の鍵生成で大きな素数を探すときに実際に使われています。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「べき乗の高速計算」の内容を、次にまとめます。次の第6章では「オイラー関数」を学びます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>反復二乗法は、指数の2進表示を使い、二乗のくり返しで得た <InlineMath math="a^{2^i}" /> を掛け合わせて <InlineMath math="a^n \bmod m" /> を求める方法である。</li>
                    <li>必要な掛け算の回数は <InlineMath math="2\lfloor \log_2 n \rfloor" /> 以下であり、単純な方法の <InlineMath math="n - 1" /> 回より圧倒的に少ない（Theorem 5.4-1）。</li>
                    <li><InlineMath math="n \nmid a" /> かつ <InlineMath math="a^{n-1} \not\equiv 1 \pmod{n}" /> となる <InlineMath math="a" /> があれば <InlineMath math="n" /> は合成数である（フェルマーテスト、Proposition 5.4-1）。</li>
                    <li>フェルマーテストを通過する合成数（カーマイケル数）も存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
